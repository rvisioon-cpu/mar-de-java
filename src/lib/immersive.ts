// Definir una cadena vacía para recuperar el selector anterior.
export const viewer = process.env.NEXT_PUBLIC_RV360_ORIGIN ?? 'https://rvisioon-mar-de-java-360.pages.dev'
export const collections: Record<string,string> = {
  "7dhMt": "edificio",
  "7dlHt": "101",
  "7dlM4": "102",
  "7dlMh": "201",
  "7dlMZ": "202",
  "7dlMd": "203",
  "7dlMP": "301",
  "7dlMD": "302",
  "7dlMF": "401",
  "7dlMH": "402",
  "7dlM3": "403",
  "7dlMt": "501",
  "7dPKv": "502",
  "7dlT4": "503"
}
export function destination(target: string){
  return Object.entries(collections).find(([key])=>target.split(/[/?&#=]/).includes(key))?.[1]
}
export function unitViewer(target:string, id?:string) {
  if (!viewer) return target
  const unit=destination(target) || (id && Object.values(collections).includes(id) ? id : undefined)
  if (!unit) return target
  const url=new URL('/recorridos/'+unit,viewer)
  if (typeof window !== 'undefined') {
    const current=new URL(location.href)
    for(const k of ['qa','ivXR','xrCheck','xrClean','xrNoHands','version'])
      if(current.searchParams.has(k))url.searchParams.set(k,current.searchParams.get(k)!)
    url.hash=current.hash
  }
  return url.href
}
