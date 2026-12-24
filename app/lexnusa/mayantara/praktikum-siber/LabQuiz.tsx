"use client";
import { useId, useState } from "react";
type Question = { readonly prompt:string; readonly options: readonly string[]; readonly correct:number; readonly explanation:string };
export default function LabQuiz({questions}:{questions:readonly Question[]}) {
 const id=useId();
 const [answers,setAnswers]=useState<Record<number,number>>({});
 const answered=questions.filter((_,i)=>answers[i]!==undefined).length;
 const correct=questions.filter((q,i)=>answers[i]===q.correct).length;
 return <section className="space-y-4" aria-label="Kuis pemahaman">
 <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-xl font-bold">Kuis pemahaman</h3><span aria-live="polite" className="font-semibold text-teal-800">{answered}/{questions.length} dijawab</span></div>
 <progress max={questions.length} value={answered} aria-label="Progres kuis" className="h-2 w-full accent-teal-800"/>
 {questions.map((q,i)=><fieldset key={q.prompt} className="space-y-2 rounded-xl border border-slate-200 p-4">
 <legend className="px-2 font-semibold">{i+1}. {q.prompt}</legend>
 {q.options.map((option,j)=><label key={option} className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-3 hover:bg-slate-50"><input className="mt-1 accent-teal-800" type="radio" name={id+"-"+i} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))}/><span>{option}</span></label>)}
 {answers[i]!==undefined&&<p role="status" className={"rounded-lg p-3 text-sm "+(answers[i]===q.correct?"bg-teal-50 text-teal-900":"bg-amber-50 text-amber-900")}><strong>{answers[i]===q.correct?"Tepat. ":"Belum tepat. "}</strong>{q.explanation}</p>}
 </fieldset>)}
 <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-100 p-4"><p aria-live="polite" className="font-semibold">{answered===questions.length?"Skor latihan: "+Math.round(100*correct/questions.length)+"/100":"Jawab seluruh pertanyaan untuk melihat skor."}</p><button type="button" onClick={()=>setAnswers({})} className="rounded-lg border border-slate-400 px-4 py-2 font-semibold">Ulangi kuis</button></div>
 </section>;
}
