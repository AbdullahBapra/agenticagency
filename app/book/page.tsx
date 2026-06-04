"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface BookForm {
  name:string; email:string; company:string; role:string;
  services:string[]; budget:string; timeline:string; team:string;
  problem:string; date:string|null; time:string|null;
}

const STEP_LABELS = [
  {n:"01",l:"About you"},{n:"02",l:"Project shape"},{n:"03",l:"Pick a time"},{n:"04",l:"Confirm"},
];

function Chip({label,on,onClick}:{label:string;on:boolean;onClick:()=>void}) {
  return (
    <button type="button" onClick={onClick}
      className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 border font-mono text-[12px] transition-all ${on?"bg-accent/12 border-accent text-fg":"border-line-2 text-fg-2 hover:text-fg hover:border-fg-3"}`}>
      <span className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 ${on?"border-accent bg-accent":"border-line-2"}`}>
        {on&&<span className="text-bg text-[10px] font-bold leading-none">✓</span>}
      </span>
      {label}
    </button>
  );
}

function Field({label,hint,children}:{label:string;hint?:string;children:React.ReactNode}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-mono text-[11px] text-fg-3 tracking-widest uppercase">
        {label}{hint&&<span className="text-fg-4 normal-case tracking-normal ml-1">· {hint}</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls = "bg-bg border border-line-2 px-4 py-3.5 text-fg text-[15px] outline-none focus:border-accent focus:shadow-[0_0_0_1px_#ff7a1a] transition-all w-full";

function Step1({form,update,toggle,onNext}:{form:BookForm;update:(k:keyof BookForm,v:string)=>void;toggle:(s:string)=>void;onNext:()=>void}) {
  const ok = form.name.trim()&&form.email.includes("@")&&form.services.length>0;
  return (
    <div className="flex flex-col gap-7" style={{animation:"stepIn .5s cubic-bezier(.2,.7,.2,1) both"}}>
      <div><div className="font-mono text-[11px] text-accent tracking-widest mb-3">step 01 / 04</div><h2 className="font-serif font-normal text-[clamp(32px,4vw,52px)] leading-[1.05] tracking-tight mb-2">About you.</h2><p className="text-fg-2 text-[15px]">So we know who&apos;s writing back.</p></div>
      <Field label="Your name"><input className={inputCls} value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Alex Chen"/></Field>
      <Field label="Work email"><input className={inputCls} type="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="alex@company.com"/></Field>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Company"><input className={inputCls} value={form.company} onChange={e=>update("company",e.target.value)} placeholder="Acme Inc."/></Field>
        <Field label="Your role"><input className={inputCls} value={form.role} onChange={e=>update("role",e.target.value)} placeholder="VP Engineering"/></Field>
      </div>
      <Field label="What can we help with" hint="multi-select">
        <div className="flex flex-wrap gap-2">
          {["Agent Development","GEO","AEO","Workflow Automation","Not sure yet"].map(s=><Chip key={s} label={s} on={form.services.includes(s)} onClick={()=>toggle(s)}/>)}
        </div>
      </Field>
      <div className="flex items-center justify-between pt-4 border-t border-line mt-2">
        <span className="font-mono text-[11px] text-fg-3">⌨ tab through, ↵ to continue</span>
        <button className="cta-primary" disabled={!ok} onClick={onNext}><span>Next · project shape</span><span className="arr">→</span></button>
      </div>
    </div>
  );
}

function Step2({form,update,onNext,onBack}:{form:BookForm;update:(k:keyof BookForm,v:string)=>void;onNext:()=>void;onBack:()=>void}) {
  const ok = form.budget&&form.timeline&&form.problem.trim().length>12;
  return (
    <div className="flex flex-col gap-7" style={{animation:"stepIn .5s cubic-bezier(.2,.7,.2,1) both"}}>
      <div><div className="font-mono text-[11px] text-accent tracking-widest mb-3">step 02 / 04</div><h2 className="font-serif font-normal text-[clamp(32px,4vw,52px)] leading-[1.05] tracking-tight mb-2">Shape of the work.</h2><p className="text-fg-2 text-[15px]">Rough numbers are fine. We&apos;ll sharpen them on the call.</p></div>
      <Field label="Budget range" hint="for the first phase">
        <div className="flex flex-wrap gap-2">{["< $20k","$20–50k","$50–100k","$100k+","Unsure"].map(o=><Chip key={o} label={o} on={form.budget===o} onClick={()=>update("budget",o)}/>)}</div>
      </Field>
      <Field label="Timeline">
        <div className="flex flex-wrap gap-2">{["ASAP","Next month","This quarter","Exploring"].map(o=><Chip key={o} label={o} on={form.timeline===o} onClick={()=>update("timeline",o)}/>)}</div>
      </Field>
      <Field label="Team size">
        <div className="flex flex-wrap gap-2">{["Just me","2–10","10–50","50–200","200+"].map(o=><Chip key={o} label={o} on={form.team===o} onClick={()=>update("team",o)}/>)}</div>
      </Field>
      <Field label="What's the problem?" hint="2–3 sentences">
        <textarea className={inputCls} rows={5} value={form.problem} onChange={e=>update("problem",e.target.value)} placeholder="We have an internal team of 12 doing X manually..."/>
        <span className="font-mono text-[10px] text-fg-3 text-right">{form.problem.length} chars</span>
      </Field>
      <div className="flex items-center justify-between pt-4 border-t border-line mt-2">
        <button className="font-mono text-[12px] text-fg-2 hover:text-accent transition-colors" onClick={onBack}>← back</button>
        <button className="cta-primary" disabled={!ok} onClick={onNext}><span>Next · pick a time</span><span className="arr">→</span></button>
      </div>
    </div>
  );
}

function Step3({form,update,onNext,onBack}:{form:BookForm;update:(k:keyof BookForm,v:string|null)=>void;onNext:()=>void;onBack:()=>void}) {
  const days:Date[]=[];
  let d=new Date(2026,4,11);
  while(days.length<10){if(d.getDay()!==0&&d.getDay()!==6)days.push(new Date(d));d=new Date(d.getTime()+86400000);}
  const times=["09:00","09:30","10:30","13:00","14:00","15:30","16:00"];
  const M=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  const D=["SUN","MON","TUE","WED","THU","FRI","SAT"];
  const ok=form.date&&form.time;
  return (
    <div className="flex flex-col gap-7" style={{animation:"stepIn .5s cubic-bezier(.2,.7,.2,1) both"}}>
      <div><div className="font-mono text-[11px] text-accent tracking-widest mb-3">step 03 / 04</div><h2 className="font-serif font-normal text-[clamp(32px,4vw,52px)] leading-[1.05] tracking-tight mb-2">Pick a time.</h2><p className="text-fg-2 text-[15px]">30 minutes. Video. We send the link by email.</p></div>
      <Field label="Date" hint="next 2 weeks · times in your local zone">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {days.map((dy,i)=>{
            const key=dy.toISOString(); const isSel=form.date===key;
            const slots=i%3===0?1:i%4===0?0:4;
            return (
              <button key={key} type="button" disabled={slots===0}
                onClick={()=>update("date",key)}
                className={`flex flex-col items-center gap-1 py-4 px-2 border transition-all ${isSel?"bg-accent/12 border-accent":"border-line-2 bg-bg hover:border-fg-3 hover:-translate-y-0.5"} ${slots===0?"opacity-35 cursor-not-allowed":""}`}>
                <span className="font-mono text-[10px] text-fg-3 tracking-widest">{D[dy.getDay()]}</span>
                <span className="font-serif text-[28px] leading-none text-fg">{dy.getDate()}</span>
                <span className="font-mono text-[10px] text-fg-3 tracking-widest">{M[dy.getMonth()]}</span>
                <span className="font-mono text-[10px] text-accent mt-1">{slots===0?"full":`${slots} open`}</span>
              </button>
            );
          })}
        </div>
      </Field>
      {form.date&&(
        <Field label="Time slot" hint="EST · UTC-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {times.map(t=>(
              <button key={t} type="button" onClick={()=>update("time",t)}
                className={`font-mono text-[13px] py-3 border transition-all ${form.time===t?"bg-accent text-[#1a0f00] border-accent":"bg-bg border-line-2 text-fg-2 hover:text-fg hover:border-fg-3"}`}>{t}</button>
            ))}
          </div>
        </Field>
      )}
      <div className="flex items-center justify-between pt-4 border-t border-line mt-2">
        <button className="font-mono text-[12px] text-fg-2 hover:text-accent transition-colors" onClick={onBack}>← back</button>
        <button className="cta-primary" disabled={!ok} onClick={onNext}><span>Confirm booking</span><span className="arr">→</span></button>
      </div>
    </div>
  );
}

function Step4({form}:{form:BookForm}) {
  const dt=form.date?new Date(form.date):null;
  const M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const D=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  return (
    <div className="flex flex-col gap-6 items-start" style={{animation:"stepIn .5s cubic-bezier(.2,.7,.2,1) both"}}>
      <div style={{animation:"pop .6s cubic-bezier(.2,.7,.2,1) both"}}><svg viewBox="0 0 60 60" width="48" height="48"><circle cx="30" cy="30" r="28" fill="none" stroke="var(--accent)" strokeWidth="1.5"/><path d="M 18 31 L 27 40 L 44 22" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
      <h2 className="font-serif font-normal text-[clamp(44px,5vw,72px)] leading-none tracking-tight">You&apos;re booked.</h2>
      <p className="text-fg-2 text-base max-w-md">Calendar invite sent to <span className="text-accent">{form.email||"your inbox"}</span>. We&apos;ll review your brief before the call.</p>
      <div className="w-full border border-dashed border-line-2 bg-bg p-6 flex flex-col gap-3 mt-2">
        {[["// when",dt?`${D[dt.getDay()]} ${dt.getDate()} ${M[dt.getMonth()]} · ${form.time} EST`:"—"],["// who",`${form.name||"—"} · ${form.company}`],["// scope",form.services.join(" · ")||"—"],["// budget",`${form.budget||"—"} · ${form.timeline}`],["// brief",form.problem||"—"]].map(([k,v])=>(
          <div key={k} className="grid grid-cols-[110px_1fr] gap-4 items-baseline pb-3 border-b border-dashed border-line last:border-0 last:pb-0">
            <span className="font-mono text-[11px] text-fg-3">{k}</span>
            <span className="text-[16px] text-fg truncate">{v}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-6 items-center pt-2">
        <Link className="cta-primary" href="/"><span>Back to home</span><span className="arr">→</span></Link>
        <Link href="/work" className="font-mono text-[12px] text-fg-2 hover:text-accent transition-colors">Browse our work →</Link>
      </div>
    </div>
  );
}

export default function BookPage() {
  const [step,setStep]=useState(1);
  const [form,setForm]=useState<BookForm>({name:"",email:"",company:"",role:"",services:[],budget:"",timeline:"",team:"",problem:"",date:null,time:null});
  const update=(k:keyof BookForm,v:string|string[]|null)=>setForm(f=>({...f,[k]:v}));
  const toggle=(s:string)=>setForm(f=>({...f,services:f.services.includes(s)?f.services.filter(x=>x!==s):[...f.services,s]}));

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="page-hero">
        <div className="grid-bg"/><div className="page-hero-glow"/>
        <div className="wrap">
          <div className="page-hero-inner reveal">
            <div className="crumbs"><Link href="/">home</Link><span className="sep">/</span><span>book</span></div>
            <span className="eyebrow">[ §00 — INTRO CALL · 30 MIN · NO PITCH DECK ]</span>
            <h1 className="page-title">Let&apos;s see if we&apos;re a <em className="ital">fit</em>.</h1>
            <p className="page-sub">Four short steps. We&apos;ll come back within 48 hours with a written go/no-go and — if no-go — three studios we&apos;d send the work to instead.</p>
          </div>
        </div>
      </section>

      {/* Layout */}
      <section className="py-16 sm:py-20">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-14 items-start">

            {/* Sidebar */}
            <aside className="flex flex-col gap-7 lg:sticky lg:top-24 reveal">
              <div>
                <div className="font-mono text-[11px] text-fg-3 tracking-widest mb-3">// progress</div>
                <ol className="flex flex-col">
                  {STEP_LABELS.map((s,i)=>{
                    const idx=i+1; const state=idx<step?"done":idx===step?"active":"todo";
                    return (
                      <li key={s.n} className={`flex items-center gap-4 py-3.5 border-b border-line relative transition-all ${state==="active"||state==="done"?"pl-3":""}`}>
                        <div className={`absolute left-0 top-0 bottom-0 w-0.5 transition-transform origin-top ${state==="active"?"bg-accent scale-y-100":state==="done"?"bg-green scale-y-100":"bg-accent scale-y-0"}`}/>
                        <span className={`w-7 h-7 border rounded-full flex items-center justify-center font-mono text-[10px] shrink-0 transition-all ${state==="done"?"bg-green border-green text-bg":state==="active"?"border-accent text-accent":"border-line-2 text-fg-3"}`}>
                          {state==="done"?"✓":s.n}
                        </span>
                        <span className={`text-[13px] ${state==="active"?"text-fg":"text-fg-2"}`}>{s.l}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Stats card */}
              <div className="border border-line-2 bg-bg-1 p-5 relative">
                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent to-transparent opacity-50"/>
                <div className="flex items-center gap-2 font-mono text-[11px] text-fg-3 tracking-widest pb-3.5 border-b border-line">
                  <span className="w-2 h-2 rounded-full bg-green shadow-[0_0_8px_#4ade80]"/>RIGHT NOW
                </div>
                {[["Calls this week","7"],["Avg first reply","4h 12m"],["Conversion to fit","63%"]].map(([k,v])=>(
                  <div key={k} className="flex justify-between py-2 border-b border-dashed border-line last:border-0 font-mono text-[12px] text-fg-2">
                    <span>{k}</span><span className="text-accent">{v}</span>
                  </div>
                ))}
                <p className="font-mono text-[10.5px] text-fg-3 pt-3 border-t border-line leading-relaxed">if we&apos;re not the right fit, we&apos;ll say so on the call.</p>
              </div>

              {/* Who you'll meet */}
              <div>
                <div className="font-mono text-[11px] text-fg-3 tracking-widest mb-3">// who you&apos;ll meet</div>
                {[{i:"MR",n:"Mara R.",r:"Partner · Agents"},{i:"JT",n:"Julien T.",r:"Partner · GEO/AEO"}].map(a=>(
                  <div key={a.i} className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-bg-2 border border-accent flex items-center justify-center font-mono text-[11px] text-accent shrink-0">{a.i}</div>
                    <div><div className="text-[13px] text-fg">{a.n}</div><div className="font-mono text-[10px] text-fg-3">{a.r}</div></div>
                  </div>
                ))}
              </div>
            </aside>

            {/* Form area */}
            <div className="bg-bg-1 border border-line-2 p-8 sm:p-12 min-h-150 relative">
              <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-accent to-transparent opacity-60"/>
              {step===1&&<Step1 form={form} update={(k,v)=>update(k,v as string)} toggle={toggle} onNext={()=>setStep(2)}/>}
              {step===2&&<Step2 form={form} update={(k,v)=>update(k,v as string)} onNext={()=>setStep(3)} onBack={()=>setStep(1)}/>}
              {step===3&&<Step3 form={form} update={(k,v)=>update(k,v)} onNext={()=>setStep(4)} onBack={()=>setStep(2)}/>}
              {step===4&&<Step4 form={form}/>}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
