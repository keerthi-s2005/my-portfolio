import {useEffect,useRef,useState} from 'react';
import {FiX,FiPlus,FiMinus} from 'react-icons/fi';

export default function CertificateModal({cert,onClose}){
 const ref=useRef(null);
 const [zoom,setZoom]=useState(1);
 useEffect(()=>{
   const d=ref.current, old=document.body.style.overflow, trigger=document.activeElement;
   d.showModal();
   document.body.style.overflow='hidden';
   return ()=>{d.close();document.body.style.overflow=old;trigger?.focus({preventScroll:true})};
 },[]);
 return <dialog ref={ref} className="cert-lightbox" onCancel={onClose} aria-labelledby="cert-heading"
  onClick={e=>{if(e.target===ref.current)onClose()}}>
  <div>
   <header><strong id="cert-heading">{cert.title}</strong>
   <button type="button" aria-label="Close certificate" onClick={onClose}><FiX/></button></header>
   <div className="cert-scroll" tabIndex={0} role="region" aria-label="Certificate preview">
    <img src={cert.image} alt={cert.title+' — '+cert.issuer} style={{width:zoom*100+'%',maxHeight:zoom===1?'62dvh':'none'}}/>
   </div>
   <footer>
    <button type="button" aria-label="Zoom out" disabled={zoom<=1} onClick={()=>setZoom(zoom-.5)}><FiMinus/></button>
    <button type="button" aria-label="Fit certificate" onClick={()=>setZoom(1)}>{zoom*100}%</button>
    <button type="button" aria-label="Zoom in" disabled={zoom>=4} onClick={()=>setZoom(zoom+.5)}><FiPlus/></button>
    <a href={cert.fileUrl} download>Download PDF ↓</a>
   </footer>
  </div>
 </dialog>
}
