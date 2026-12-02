import { useState } from 'react'
import { ArtifactExhibit } from './Artifact'

const stops = [
  {place:'Calamba',date:'1861–1882',where:'Philippines',context:'Home and early education formed Rizal’s first understanding of family, land, and unequal colonial power.',image:'calamba-house'},
  {place:'Madrid',date:'From 1882',where:'Spain',context:'Rizal continued medical study and met Filipino reformists seeking political representation and equality.',image:'illustrados'},
  {place:'Berlin',date:'1887',where:'Germany',context:'Publication of Noli Me Tangere made the social critique of colonial life available in print.',image:'noli-cover'},
  {place:'Ghent',date:'1891',where:'Belgium',context:'El Filibusterismo appeared here with a darker account of failed reform and political violence.',image:'fili-manuscript'},
  {place:'Dapitan',date:'1892–1896',where:'Philippines',context:'Exile narrowed Rizal’s movement while he practiced medicine, taught, and worked with the community.',image:'dapitan-shrine'},
]
export function TravelExhibit() {
  const [selected,setSelected]=useState(0)
  const stop=stops[selected]
  return <section className="travel-exhibit" aria-labelledby="travel-title">
    <span className="overline">THE TRAVEL EXHIBIT · VERIFIED STOPS</span><h2 id="travel-title">A life across borders</h2>
    <p className="travel-disclaimer">Schematic sequence of documented places. The line is a narrative device, not a mapped itinerary or precise route.</p>
    <div className="travel-layout"><div className="travel-map"><svg viewBox="0 0 640 280" aria-hidden="true"><path d="M34 190 C130 240 180 70 285 125 S420 265 500 130 S570 70 610 95" fill="none" stroke="#806446" strokeWidth="2" strokeDasharray="5 9"/></svg>{stops.map((s,i)=><button key={s.place} className={`travel-point point-${i} ${i===selected?'selected':''}`} onClick={()=>setSelected(i)} aria-pressed={i===selected}><span>{String(i+1).padStart(2,'0')}</span>{s.place}</button>)}</div><div className="travel-detail" aria-live="polite"><span className="overline">{stop.where} · {stop.date}</span><h3>{stop.place}</h3><p>{stop.context}</p><ArtifactExhibit ids={[stop.image]}/></div></div>
  </section>
}
