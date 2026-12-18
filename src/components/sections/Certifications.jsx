import {useState} from 'react';
import {FiArrowUpRight,FiDownload} from 'react-icons/fi';
import {certifications} from '../../data/index.js';
import CertificateModal from './CertificateModal.jsx';
import './Certifications.css';

export default function Certifications(){
  const [filter,setFilter]=useState('All');
  const [selected,setSelected]=useState(null);
  const list=certifications.filter(c=>filter==='All'||filter===c.category);
  return <section id="certifications" className="section credentials">
    <div className="container">
      <div className="section-header">
        <div className="section-eyebrow">Credentials</div>
        <h2 className="section-title">Training &amp; <span className="accent-text">certificates</span></h2>
        <div className="cert-filters" role="group" aria-label="Filter certificates">
          {['All','Internship','Course'].map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>
            {f==='All'?'All':f+'s'} · {certifications.filter(c=>f==='All'||c.category===f).length}
          </button>)}
        </div>
      </div>
      <div className="cert-gallery">
        {list.map(c=><article key={c.id}>
          <button type="button" className="cert-open" onClick={()=>setSelected(c)}>
            <span className="cert-art"><img src={c.thumb} loading="lazy" alt=""/></span>
            <small>{c.category} · {c.period}</small>
            <strong>{c.title}</strong><span>{c.issuer}</span>
            <b>View certificate <FiArrowUpRight/></b>
          </button>
          <a href={c.fileUrl} download aria-label={'Download '+c.title+' PDF'}><FiDownload/></a>
        </article>)}
      </div>
    </div>
    {selected&&<CertificateModal cert={selected} onClose={()=>setSelected(null)}/>}
  </section>
}
