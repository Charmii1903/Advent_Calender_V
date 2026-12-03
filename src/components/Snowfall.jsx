import { useMemo } from 'react'
export default function Snowfall() {
  const flakes = useMemo(() => Array.from({length:52},(_,i)=>({
    id:i,left:`${(i*37)%100}%`,delay:`${(i%13)*-1.7}s`,duration:`${12+(i%10)}s`,
    size:`${2+(i%4)}px`,opacity:.22+(i%6)*.1
  })),[])
  return <div className="snow-layer" aria-hidden="true">
    {flakes.map(f=><i key={f.id} style={{left:f.left,animationDelay:f.delay,animationDuration:f.duration,width:f.size,height:f.size,opacity:f.opacity}} />)}
  </div>
}