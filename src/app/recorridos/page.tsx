'use client'
import { useEffect, useRef, useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import { getToursPublic } from '@/app/actions/tours'
import { viewer, destination } from '@/lib/immersive'
import Legacy from './Legacy'

export default function RecorridosPage(){
  const frame=useRef<HTMLIFrameElement>(null)
  const [menu,showMenu]=useState(false)
  const [src,open]=useState('')
  useEffect(()=>{
    if(!viewer) return
    const origin=new URL(viewer).origin
    const start=new URL(location.pathname+location.search+location.hash,origin)
    let active=true
    const receive=(event:MessageEvent)=>{
      if(event.origin!==origin || event.source!==frame.current?.contentWindow)return
      const msg=event.data
      if(msg?.type==='iv:menu')showMenu(true)
      if(msg?.type==='iv:route' && typeof msg.path==='string' && /^\/recorridos(?:\/[\w-]+)?(?:[?#]|$)/.test(msg.path)){
        const next=new URL(msg.path,location.origin)
        if(next.origin===location.origin && next.href!==location.href)history.replaceState(history.state,'',next.href)
      }
    }
    window.addEventListener('message',receive)
    async function launch(){
      if(process.env.NEXT_PUBLIC_IV_LOCAL!=='1'){
        try {
          const rows=await getToursPublic()
          const selected=rows.find(r=>r.id===start.searchParams.get('tourId'))
          const id=selected && destination(selected.targetUrl || '')
          if(id)start.pathname='/recorridos/'+id
          const ids=rows.map(r=>destination(r.targetUrl || '')).filter(Boolean)
          if(ids.length)start.searchParams.set('inventario',ids.join(','))
        } catch { /* Catálogo local si D1 no responde */ }
      }
      if(active)open(start.href)
    }
    void launch()
    return ()=>{active=false;window.removeEventListener('message',receive)}
  },[])
  if(!viewer)return <Legacy/>
  return <main style={{position:'fixed',inset:0,height:'100dvh',background:'#0b2039'}}>
    {src && <iframe ref={frame} title="Recorridos 360° · Mar de Java" src={src} allowFullScreen allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen; autoplay" style={{width:'100%',height:'100%',border:0,display:'block'}}/>}
    <Sidebar isOpen={menu} onClose={()=>showMenu(false)}/>
  </main>
}
