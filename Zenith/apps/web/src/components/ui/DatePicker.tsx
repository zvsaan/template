"use client"
import React, { useEffect, useId, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react"

export interface DatePickerProps {
  label?:string; required?:boolean; helperText?:string; error?:string; value?:string; onValueChange?:(value:string)=>void; disabled?:boolean; id?:string; className?:string; placeholder?:string; sizeVariant?:"sm"|"md"|"lg"
  /** Batas bawah tanggal yang bisa dipilih, format ISO (yyyy-mm-dd) */
  minDate?:string
  /** Batas atas tanggal yang bisa dipilih, format ISO (yyyy-mm-dd) */
  maxDate?:string
  /** Sembunyikan tombol "Hari ini" dan "Hapus" */
  hideFooter?:boolean
}

const MONTHS=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"]
const MONTHS_SHORT=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"]
const DAYS=["Min","Sen","Sel","Rab","Kam","Jum","Sab"]
const YEARS_PER_PAGE=12
const PANEL_HEIGHT=372
const PANEL_WIDTH=336

const iso=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`
const parse=(v?:string)=>{if(!v)return null;const d=new Date(`${v}T00:00:00`);return Number.isNaN(d.getTime())?null:d}
const parseOrToday=(v?:string)=>parse(v)??new Date()

/** Bentuk yang DIKETIK sekaligus yang ditampilkan: 10/09/2026.
 *
 *  Sebelumnya kolom ini menampilkan "10 September 2026" — enak dibaca, tetapi
 *  mustahil diketik, dan setiap tanggal harus dipilih lewat kalender. Pada
 *  formulir transaksi yang diisi puluhan kali sehari, itu berarti tangan
 *  berpindah ke tetikus di tengah pengetikan. */
const tampil=(v?:string)=>{const d=parse(v);return d?`${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}/${d.getFullYear()}`:""}

/** Menyisipkan garis miring sambil mengetik: "10" → "10/", "1009" → "10/09".
 *
 *  Yang disimpan hanya angkanya, jadi pemakai boleh mengetik garis miringnya
 *  sendiri atau tidak sama sekali — keduanya menghasilkan bentuk yang sama. */
const berimask=(mentah:string)=>{
  const angka=mentah.replace(/\D/g,"").slice(0,8)
  let hasil=angka.slice(0,2)
  if(angka.length>2)hasil+=`/${angka.slice(2,4)}`
  if(angka.length>4)hasil+=`/${angka.slice(4,8)}`
  return hasil
}

/** Mengubah "10/09/2026" menjadi tanggal — dan menolak yang cuma terlihat benar.
 *
 *  Pemeriksaan balik (bandingkan hasilnya dengan angka yang diketik) diperlukan
 *  karena `new Date(2026, 1, 31)` tidak gagal, melainkan diam-diam bergeser ke
 *  3 Maret. Tanpa ini, mengetik 31/02 menghasilkan tanggal yang tidak pernah
 *  diketik siapa pun. */
const dariKetikan=(teks:string):Date|null=>{
  const angka=teks.replace(/\D/g,"")
  if(angka.length!==8)return null
  const hari=Number(angka.slice(0,2)),bulan=Number(angka.slice(2,4)),tahun=Number(angka.slice(4,8))
  const d=new Date(tahun,bulan-1,hari)
  return d.getFullYear()===tahun&&d.getMonth()===bulan-1&&d.getDate()===hari?d:null
}
const sameDay=(a:Date,b:Date)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate()
/** Grid 6 minggu penuh supaya tinggi kalender tidak berubah saat ganti bulan */
const calendarDays=(year:number,month:number)=>{const start=new Date(year,month,1-new Date(year,month,1).getDay());return Array.from({length:42},(_,i)=>new Date(start.getFullYear(),start.getMonth(),start.getDate()+i))}

const navBtn="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-surface-hover dark:hover:text-fg"
const headBtn="rounded-lg px-2 py-1 text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:text-fg dark:hover:bg-surface-hover"
const gridBtn="rounded-lg py-3 text-sm font-semibold transition"

export const DatePicker=React.forwardRef<HTMLInputElement,DatePickerProps>(({label,required,helperText,error,value,onValueChange,disabled,id,className="",placeholder="dd/mm/yyyy",sizeVariant="md",minDate,maxDate,hideFooter},ref)=>{
  const generated=useId()
  const fieldId=id||generated
  const anchor=useRef<HTMLDivElement>(null),panel=useRef<HTMLDivElement>(null)
  const [open,setOpen]=useState(false)
  const [view,setView]=useState<"days"|"months"|"years">("days")
  const [viewYear,setViewYear]=useState(()=>parseOrToday(value).getFullYear())
  const [viewMonth,setViewMonth]=useState(()=>parseOrToday(value).getMonth())
  const [yearPage,setYearPage]=useState(()=>Math.floor(parseOrToday(value).getFullYear()/YEARS_PER_PAGE)*YEARS_PER_PAGE)
  const [coords,setCoords]=useState({top:0,left:0,width:PANEL_WIDTH})

  const selected=useMemo(()=>parse(value),[value])
  const min=useMemo(()=>parse(minDate),[minDate])
  const max=useMemo(()=>parse(maxDate),[maxDate])
  const days=useMemo(()=>calendarDays(viewYear,viewMonth),[viewYear,viewMonth])
  const sizes={sm:"h-10 text-xs",md:"h-12 text-sm",lg:"h-14 text-base"}

  const isDisabledDate=(d:Date)=>(min!==null&&d<min)||(max!==null&&d>max)

  const openCalendar=()=>{
    if(disabled)return
    const base=parseOrToday(value)
    setViewYear(base.getFullYear());setViewMonth(base.getMonth())
    setYearPage(Math.floor(base.getFullYear()/YEARS_PER_PAGE)*YEARS_PER_PAGE)
    setView("days")
    const r=anchor.current?.getBoundingClientRect()
    if(r){
      // Balik ke atas field kalau ruang di bawah tidak cukup
      const below=r.bottom+8, top=below+PANEL_HEIGHT>window.innerHeight?Math.max(8,r.top-PANEL_HEIGHT-8):below
      setCoords({top,left:Math.max(8,Math.min(r.left,window.innerWidth-PANEL_WIDTH-8)),width:Math.max(300,Math.min(PANEL_WIDTH,Math.max(r.width,300)))})
    }
    setOpen(true)
  }

  useEffect(()=>{
    if(!open)return
    const close=(e:MouseEvent)=>{if(!anchor.current?.contains(e.target as Node)&&!panel.current?.contains(e.target as Node))setOpen(false)}
    const esc=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)}
    document.addEventListener("mousedown",close);document.addEventListener("keydown",esc)
    return()=>{document.removeEventListener("mousedown",close);document.removeEventListener("keydown",esc)}
  },[open])

  const commit=(d:Date)=>{onValueChange?.(iso(d));setOpen(false)}

  /** Apa yang sedang tertulis di kolom, terpisah dari nilai yang tersimpan.
   *
   *  Keduanya dipisah karena selama mengetik ("10/0") tulisannya belum berupa
   *  tanggal yang sah, dan memaksa nilai tersimpan mengikutinya berarti
   *  memberitahu formulir bahwa tanggalnya berubah pada tiap ketukan. */
  const [teks,setTeks]=useState(()=>tampil(value))
  useEffect(()=>{setTeks(tampil(value))},[value])

  const ketik=(mentah:string)=>{
    const rapi=berimask(mentah)
    setTeks(rapi)
    // Nilai baru diteruskan begitu delapan angkanya lengkap DAN masuk akal —
    // tidak menunggu kolomnya ditinggalkan, supaya tanggal yang benar langsung
    // terpakai tanpa satu langkah tambahan.
    const d=dariKetikan(rapi)
    if(d&&!isDisabledDate(d))onValueChange?.(iso(d))
  }

  /** Ketikan yang belum selesai atau tidak sah dikembalikan ke nilai tersimpan.
   *
   *  Membiarkannya menggantung membuat kolom menampilkan "31/02/2026" padahal
   *  yang tersimpan tanggal lain — dan pemakainya tidak punya cara tahu mana
   *  yang benar-benar akan disimpan. */
  const rapikan=()=>setTeks(tampil(value))
  const stepBack=()=>{if(view==="days"){const d=new Date(viewYear,viewMonth-1,1);setViewYear(d.getFullYear());setViewMonth(d.getMonth())}else if(view==="months")setViewYear(y=>y-1);else setYearPage(y=>y-YEARS_PER_PAGE)}
  const stepNext=()=>{if(view==="days"){const d=new Date(viewYear,viewMonth+1,1);setViewYear(d.getFullYear());setViewMonth(d.getMonth())}else if(view==="months")setViewYear(y=>y+1);else setYearPage(y=>y+YEARS_PER_PAGE)}
  const gotoYears=()=>{setYearPage(Math.floor(viewYear/YEARS_PER_PAGE)*YEARS_PER_PAGE);setView("years")}

  return <div className="flex w-full flex-col gap-1.5">
    {label&&<label htmlFor={fieldId} className="text-xs font-bold text-slate-700 dark:text-fg-secondary sm:text-sm">{label}{required&&<span className="ml-0.5 text-rose-500" aria-hidden="true">*</span>}</label>}
    <div ref={anchor} className="relative flex w-full items-center">
      {/* Ikon kalender sengaja DI LUAR rantai Tab dan Enter (`tabIndex={-1}`):
          kolomnya sekarang bisa diketik, jadi berhenti di ikonnya cuma menambah
          satu ketukan sebelum sampai ke kolom berikutnya. Membukanya tetap bisa
          lewat klik atau panah bawah dari dalam kolom. */}
      <button type="button" tabIndex={-1} disabled={disabled} onClick={openCalendar} aria-label="Buka kalender"
        className="absolute left-3 flex items-center text-slate-500 transition hover:text-blue-600 disabled:opacity-60">
        <Calendar className="h-4 w-4 shrink-0"/>
      </button>
      <input id={fieldId} ref={ref} type="text" inputMode="numeric" autoComplete="off" disabled={disabled}
        value={teks} placeholder={placeholder}
        onChange={e=>ketik(e.target.value)} onBlur={rapikan}
        onKeyDown={e=>{if(e.key==="ArrowDown"&&!open){e.preventDefault();openCalendar()}}}
        className={`w-full rounded-xl border bg-white/60 pl-10 pr-4 font-medium text-slate-800 transition placeholder:text-slate-400 hover:bg-white/80 focus:border-blue-600 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:border-line dark:bg-[var(--field-bg)] dark:text-fg ${sizes[sizeVariant]} ${error?"border-rose-500":open?"border-blue-600":"border-slate-200/80"} ${className}`}/>
    </div>
    {error?<span className="text-xs text-rose-500">{error}</span>:helperText?<span className="text-xs text-slate-500">{helperText}</span>:null}

    {open&&createPortal(
      <div ref={panel} role="dialog" aria-label={label||"Pilih tanggal"} className="fixed z-[1100] rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-line dark:bg-[var(--field-bg)]" style={{top:coords.top,left:coords.left,width:coords.width}}>
        <div className="mb-4 flex items-center justify-between">
          <button type="button" onClick={stepBack} className={navBtn} aria-label="Sebelumnya"><ChevronLeft className="h-4 w-4"/></button>
          {view==="days"&&<div className="flex items-center gap-1">
            <button type="button" onClick={()=>setView("months")} className={headBtn}>{MONTHS[viewMonth]}</button>
            <button type="button" onClick={gotoYears} className={headBtn}>{viewYear}</button>
          </div>}
          {view==="months"&&<button type="button" onClick={gotoYears} className={headBtn}>{viewYear}</button>}
          {view==="years"&&<span className="px-3 py-1 text-sm font-bold text-slate-800 dark:text-fg">{yearPage} – {yearPage+YEARS_PER_PAGE-1}</span>}
          <button type="button" onClick={stepNext} className={navBtn} aria-label="Berikutnya"><ChevronRight className="h-4 w-4"/></button>
        </div>

        {view==="days"&&<>
          <div className="grid grid-cols-7 gap-1">{DAYS.map(d=><span key={d} className="py-1 text-center text-[10px] font-bold text-slate-400">{d}</span>)}</div>
          <div className="grid grid-cols-7 gap-1">{days.map((d,i)=>{
            const outside=d.getMonth()!==viewMonth
            const blocked=isDisabledDate(d)
            const active=selected!==null&&sameDay(d,selected)
            const today=sameDay(d,new Date())
            return <button key={i} type="button" disabled={blocked} onClick={()=>commit(d)}
              className={`flex h-9 items-center justify-center rounded-lg text-xs font-semibold transition ${outside?"text-slate-400 opacity-50":"text-slate-700 dark:text-fg-secondary"} ${blocked?"cursor-not-allowed opacity-30":"hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950/40"} ${active?"bg-blue-600 text-white hover:bg-blue-600 hover:text-white dark:text-white":""} ${today&&!active?"ring-1 ring-inset ring-blue-500":""}`}>
              {d.getDate()}
            </button>
          })}</div>
        </>}

        {view==="months"&&<div className="grid grid-cols-3 gap-2 py-1">{MONTHS_SHORT.map((m,idx)=>{
          const active=selected!==null&&selected.getFullYear()===viewYear&&selected.getMonth()===idx
          return <button key={m} type="button" onClick={()=>{setViewMonth(idx);setView("days")}}
            className={`${gridBtn} ${active||idx===viewMonth?"bg-blue-600 text-white":"text-slate-700 hover:bg-slate-100 dark:text-fg-secondary dark:hover:bg-surface-hover"}`}>{m}</button>
        })}</div>}

        {view==="years"&&<div className="grid grid-cols-3 gap-2 py-1">{Array.from({length:YEARS_PER_PAGE},(_,i)=>yearPage+i).map(year=>
          <button key={year} type="button" onClick={()=>{setViewYear(year);setView("months")}}
            className={`${gridBtn} ${year===viewYear?"bg-blue-600 text-white":"text-slate-700 hover:bg-slate-100 dark:text-fg-secondary dark:hover:bg-surface-hover"}`}>{year}</button>
        )}</div>}

        {!hideFooter&&<div className="mt-3 flex justify-between border-t border-slate-100 pt-3 dark:border-line">
          <button type="button" onClick={()=>{onValueChange?.("");setOpen(false)}} className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-fg">Hapus</button>
          <button type="button" disabled={isDisabledDate(new Date())} onClick={()=>commit(new Date())} className="text-xs font-bold text-blue-600 disabled:opacity-40">Hari ini</button>
        </div>}
      </div>,document.body)}
  </div>
})
DatePicker.displayName="DatePicker"
