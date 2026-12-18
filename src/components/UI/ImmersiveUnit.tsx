'use client'
import {useEffect,useRef} from 'react'
export default function ImmersiveUnit({src,close}:{src:string,close:()=>void}){
  const frame=useRef<HTMLIFrameElement>(null)
  useEffect(()=>{
    function receive(event:MessageEvent){
      if(event.origin===new URL(src).origin && event.source===frame.current?.contentWindow && event.data?.type==='iv:back') close()
    }
    window.addEventListener('message',receive)
    return ()=>window.removeEventListener('message',receive)
  },[close,src])
  const url=new URL(src)
  url.searchParams.set('ficha','1')
  return <iframe ref={frame} title="Visita de la unidad" src={url.href}
    allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen; autoplay" allowFullScreen
    style={{position:'fixed',inset:0,width:'100%',height:'100dvh',border:0,background:'#10233c',zIndex:100}}/>
}
