'use client'
import { registerKuulaOpening } from '@/app/actions/analytics'
import {useEffect,useRef} from 'react'
export default function ImmersiveUnit({src,close,unitId}:{src:string,unitId:string,close:()=>void}){
  const frame=useRef<HTMLIFrameElement>(null)
  const sent = useRef(false)
  useEffect(()=>{
    function receive(event:MessageEvent){
      const target = new URL(src)
      if(event.origin!==target.origin || event.source!==frame.current?.contentWindow) return
      if(event.data?.type==='iv:back') close()
      if (!sent.current && !target.searchParams.has('qa') && event.data?.type === 'iv:route' &&
          typeof event.data.path === 'string' && event.data.path.split(/[?#]/)[0] === target.pathname &&
          event.data.path.includes('#') && typeof globalThis.crypto?.randomUUID === 'function') {
        sent.current = true
        void registerKuulaOpening('unit', unitId, crypto.randomUUID()).catch(() => {})
      }
    }
    window.addEventListener('message',receive)
    return ()=>window.removeEventListener('message',receive)
  },[close,src,unitId])
  const url=new URL(src)
  url.searchParams.set('ficha','1')
  return <iframe ref={frame} title="Visita de la unidad" src={url.href}
    allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen; autoplay" allowFullScreen
    style={{position:'fixed',inset:0,width:'100%',height:'100dvh',border:0,background:'#10233c',zIndex:100}}/>
}
