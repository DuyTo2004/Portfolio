import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { projects, type Project } from './projects'
import { Particles } from './Particles'
import './style.css'

const linkedin = 'https://www.linkedin.com/in/t%C3%B4-kh%C3%A1nh-duy-2810b1362/'
const email = 'tokhanhduyschool@gmail.com'
function Arrow({diagonal = false}: {diagonal?:boolean}) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}
function Button({href,children,secondary=false}: {href:string,children:string,secondary?:boolean}) {
  return <a className={'button'+(secondary?' secondary':'')} href={href}><span>{children}<Arrow diagonal={href.startsWith('http')}/></span></a>
}
function Shot({p,small=false,eager=false}: {p:Project,small?:boolean,eager?:boolean}) {
  const [failed,setFailed] = useState(false)
  return failed ? <span className="fallback">{p.alt}</span> : <img className={'shot '+p.image} src={'/media/'+p.image+(small?'-card':'')+'.webp'} alt={p.alt} loading={eager?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)}/>
}
function Header() {
  return <header><div className="wrap bar"><a href="/" className="brand" aria-label="To Khanh Duy, home"><span className="mark" aria-hidden="true"><i/><i/><i/></span>To Khanh Duy</a><nav aria-label="Primary"><a href="/#projects">Projects</a><a href="/#about">About</a><a href="/#contact">Contact <Arrow diagonal/></a></nav></div></header>
}
function Card({p}: {p:Project}) {
  return <a className="card" href={'/projects/'+p.slug}><article><div className="frame"><Shot p={p} small/></div><div className="card-body"><small>{p.kind} <b>·</b> {p.format}</small><div className="card-title"><h3>{p.title}</h3><Arrow diagonal/></div><p>{p.summary}</p></div></article></a>
}
function Home() {
  const city = projects[0]
  return <>
    <section className="hero"><div><p className="eyebrow"><i/> Game design portfolio</p><h1>Hi, I’m<br/><em>To Khanh Duy.</em></h1><h2>Game Designer &amp; Gameplay Programmer</h2><p>I build gameplay systems and interactive prototypes, with a focus on simulation, strategy, and game mechanics.</p><div className="actions"><Button href="#projects">View Projects</Button><Button secondary href="#contact">Contact</Button></div></div>
    <a className="feature" href={'/projects/'+city.slug}><figure><div className="feature-image"><Shot p={city} eager/></div><figcaption><span><small>Featured game</small><strong>CityScape Visionary</strong></span><Arrow diagonal/></figcaption></figure></a></section>
    <section id="projects"><div className="section-heading"><h2>Game projects</h2><span>Unity</span></div><div className="grid">{projects.slice(0,2).map(p=><Card key={p.slug} p={p}/>)}</div>
    <div className="section-heading second"><h2>3D &amp; research</h2></div><div className="grid other">{projects.slice(2).map(p=><Card key={p.slug} p={p}/>)}</div></section>
    <div className="end-grid"><section id="about"><h2>About me</h2><p>My background is in game design at RMIT University Vietnam. I like working on the rules behind a game, from how a building finds its plot to how an army decides to retreat.</p></section><section id="contact"><h2>Contact</h2><a href={'mailto:'+email}>Email me at {email} <Arrow diagonal/></a><a href={linkedin}>My LinkedIn profile <Arrow diagonal/></a><a href="https://blueskyvl123.itch.io/">My games on itch.io <Arrow diagonal/></a></section></div>
  </>
}
function Detail({p}: {p:Project}) {
  const [videoFailed,setVideoFailed] = useState(false)
  return <div className="detail"><a className="back" href="/#projects">← Back to Projects</a><small>{p.kind} <b>·</b> {p.format}</small><h1>{p.title}</h1><div className="detail-grid"><div className="media">{p.video && !videoFailed ? <video controls playsInline preload="none" poster="/media/bed.webp" aria-label="Before Bed, a first-person bedroom animation" src={p.video} onError={()=>setVideoFailed(true)}/> : <Shot p={p} eager/>}{videoFailed && <p>The video is unavailable. The still shows the bedroom lighting.</p>}</div><div className="overview"><p>{p.description}</p><div className="actions">{p.links.map(([label,url],i)=><Button key={url} href={url} secondary={i>0}>{label}</Button>)}</div></div></div>
    {p.notes.length>0 && <section className="notes"><h2>My contributions</h2><div>{p.notes.map(([title,body])=><section key={title}><h3>{title}</h3><p>{body}</p></section>)}</div></section>}{p.credit && <p className="credit">{p.credit}</p>}</div>
}
function App() {
  const path = location.pathname.replace(/\/+$/, '')
  const p = projects.find(item=>path==='/projects/'+item.slug)
  useEffect(()=>{
    if (p) {
      document.title = p.title+' · To Khanh Duy'
      document.querySelector('meta[name="description"]')?.setAttribute('content', p.summary)
    } else if (path) document.title = 'Page not found · To Khanh Duy'
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [p,path])
  return <><Particles/><a className="skip" href="#main">Skip to content</a><Header/><main className="wrap" id="main">{p ? <Detail p={p}/> : !path ? <Home/> : <section className="detail"><h1>Page not found</h1><Button href="/#projects">Back to Projects</Button></section>}</main><footer><div className="wrap">To Khanh Duy <span>Game design &amp; gameplay programming</span></div></footer></>
}
createRoot(document.getElementById('root')!).render(<App/>)
