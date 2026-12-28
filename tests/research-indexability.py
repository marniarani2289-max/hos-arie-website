"""Run with Python 3.9+: python3 tests/research-indexability.py [origin-to-test]."""
import json
import re
import sys
from html.parser import HTMLParser
from urllib.error import HTTPError
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

CANONICAL = "https://www.hossibarani.com"
BASE = (sys.argv[1] if len(sys.argv) > 1 else CANONICAL).rstrip("/")
HUB = "/research"
REQUIRED = {
    HUB + "/malay-ethical-constitutionalism",
    HUB + "/raja-ali-haji",
    HUB + "/indigenous-constitutionalism",
    HUB + "/constitutional-governance",
}


def check(condition, message):
    if not condition:
        raise ValueError(message)


def fetch(path, status=200):
    request = Request(BASE + path, headers={"User-Agent": "RAHRN-Research-SEO-Audit/1.0"})
    try:
        response = urlopen(request, timeout=25)
    except HTTPError as error:
        response = error
    with response:
        check(response.status == status, f"{path}: HTTP {response.status}, expected {status}")
        check(response.geturl() == BASE + path, f"{path}: redirect to {response.geturl()}")
        return response.read().decode("utf-8"), response.headers


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.links = []
        self.canonical = []
        self.meta = {}
        self.nodes = []
        self.capturing = None
        self.parts = []
        self.titles = []
        self.headings = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canonical.append(a.get("href"))
        if tag == "a" and "href" in a:
            self.links.append(a["href"])
        if tag == "meta":
            key = a.get("name", a.get("property", "")).lower()
            self.meta.setdefault(key, []).append(a.get("content", ""))
        if tag in ("title", "h1") or (tag == "script" and a.get("type") == "application/ld+json"):
            self.capturing = tag
            self.parts = []

    def handle_data(self, data):
        if self.capturing:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if self.capturing != tag:
            return
        content = "".join(self.parts)
        if tag == "script":
            parsed = json.loads(content)
            for obj in parsed if isinstance(parsed, list) else [parsed]:
                self.nodes.extend(obj.get("@graph", [obj]))
        else:
            target = self.headings if tag == "h1" else self.titles
            target.append(" ".join(content.split()))
        self.capturing = None

    def entity(self, name, entity_id):
        found = [n for n in self.nodes if n.get("@type") == name and n.get("@id") == entity_id]
        check(len(found) == 1, f"Missing or duplicate {name} at {entity_id}")
        return found[0]


def robots_groups(text):
    groups, agents, rules = [], [], []
    for line in text.splitlines():
        key, _, value = line.split("#")[0].partition(":")
        key, value = key.lower().strip(), value.strip()
        if key == "user-agent":
            if rules:
                groups.append((agents, rules))
                agents, rules = [], []
            agents.append(value.lower())
        elif agents and key in ("allow", "disallow"):
            rules.append((key, value))
    return groups + [(agents, rules)]


def crawlable(groups, bot, path):
    matches = [(len(a) if a != "*" else 0, rules)
               for agents, rules in groups for a in agents if a == "*" or a in bot]
    specificity = max((rank for rank, _ in matches), default=-1)
    applicable = [(0, True)]
    for rank, rules in matches:
        if rank != specificity:
            continue
        for key, pattern in rules:
            if not pattern:
                continue
            anchored = pattern.endswith("$")
            value = pattern[:-1] if anchored else pattern
            regex = re.escape(value).replace(r"\*", ".*") + ("$" if anchored else "")
            if re.match(regex, path):
                applicable.append((len(value.replace("*", "")), key == "allow"))
    return max(applicable)[1]


def inspect(path, urls, groups):
    url = CANONICAL + path
    check(urls.count(url) == 1, f"{url}: expected one sitemap entry, found {urls.count(url)}")
    for bot in ("googlebot", "bingbot", "oai-searchbot"):
        check(crawlable(groups, bot, path), f"{path}: robots.txt blocks {bot}")
    html, headers = fetch(path)
    page = Page(html)
    directives = list(headers.get_all("X-Robots-Tag", []))
    for name in ("robots", "googlebot", "bingbot", "oai-searchbot"):
        directives.extend(page.meta.get(name, []))
    check(not re.search(r"\b(noindex|none|nofollow)\b", ",".join(directives), re.I),
          f"{path}: restrictive indexing or link directives {directives}")
    check(page.canonical == [url], f"{path}: canonical {page.canonical}")
    check(page.meta.get("og:url") == [url], f"{path}: og:url differs from canonical")
    check(len(page.headings) == len(page.titles) == 1, f"{path}: expected one H1 and title")
    check(len(page.meta.get("description", [])) == 1, f"{path}: expected one description")
    return page


def main():
    robots, _ = fetch("/robots.txt")
    check(re.search(r"^sitemap:\s*" + re.escape(CANONICAL + "/sitemap.xml") + r"\s*$",
                    robots, re.M | re.I), "Missing robots.txt sitemap reference")
    groups = robots_groups(robots)
    xml, _ = fetch("/sitemap.xml")
    urls = [loc.text for loc in ElementTree.fromstring(xml).findall("{*}url/{*}loc")]
    hub = inspect(HUB, urls, groups)
    check("/raja-ali-haji" in hub.links, "Missing link to the RAHRN portal")
    collection = hub.entity("CollectionPage", CANONICAL + HUB + "#webpage")
    items = collection["mainEntity"]["itemListElement"]
    paths = [urlsplit(i["item"]["url"]).path for i in items]
    check(REQUIRED <= set(paths) and len(paths) == len(set(paths)), "Incomplete or duplicate catalogue")
    for i, (item, path) in enumerate(zip(items, paths), start=1):
        url = CANONICAL + path
        check(item["position"] == i and item["item"] == {"@id": url + "#programme", "url": url},
              f"{path}: incorrect listing")
        check(path in hub.links, f"{path}: missing hub link")
        page = inspect(path, urls, groups)
        project = page.entity("ResearchProject", url + "#programme")
        web = page.entity("WebPage", url + "#webpage")
        crumbs = page.entity("BreadcrumbList", url + "#breadcrumb")
        check(web["mainEntity"]["@id"] == project["@id"] and web["isPartOf"]["@id"] == collection["@id"],
              f"{path}: broken graph references")
        check(web["breadcrumb"]["@id"] == crumbs["@id"] and
              [c["item"] for c in crumbs["itemListElement"]] == [CANONICAL + HUB, url],
              f"{path}: breadcrumb mismatch")
        title = item["name"]
        check(page.headings == [title] and title in page.titles[0] and project["name"] == title,
              f"{path}: title mismatch")
        check(page.meta["description"] == [project["description"]] and
              page.meta.get("og:description") == page.meta.get("twitter:description") == page.meta["description"] and
              page.meta.get("og:title") == page.meta.get("twitter:title") == [title],
              f"{path}: description or sharing metadata mismatch")
        links = {urlsplit(urljoin(url, link)).geturl().split("#")[0] for link in page.links}
        targets = {CANONICAL + target for target in [HUB, *paths] if target != path}
        check(targets <= links, f"{path}: missing internal links {targets - links}")
        print("PASS", path)
    fetch(HUB + "/__rahrn-unknown-programme__", status=404)
    print(f"PASS hub, {len(items)} programmes, unknown route 404; {len(urls)} sitemap URLs")


if __name__ == "__main__":
    main()
