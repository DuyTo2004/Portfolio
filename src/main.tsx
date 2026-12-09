import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { projects, type Project } from './projects'
import { Particles } from './Particles'
import './style.css'

const linkedin = 'https://www.linkedin.com/in/t%C3%B4-kh%C3%A1nh-duy-2810b1362/'
const email = 'duykevintokhanh@gmail.com'
function Arrow() {
  return <span className="arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M2 9h11V4l10 8-10 8v-5H2z"/></svg></span>
}
function Button({href,children,secondary=false}: {href:string,children:string,secondary?:boolean}) {
  return <a className={'button'+(secondary?' secondary':'')} href={href}><span>{children}<Arrow/></span></a>
}
function Shot({p,small=false,eager=false}: {p:Project,small?:boolean,eager?:boolean}) {
  const [failed,setFailed] = useState(false)
  return failed ? <span className="fallback">{p.alt}</span> : <img className={'shot '+p.image} src={'/media/'+p.image+(small?'-card':'')+'.webp'} alt={p.alt} loading={eager?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)}/>
}
function Header() {
  return <header><div className="wrap bar"><a href="/" className="brand" aria-label="To Khanh Duy, home">To Khanh Duy</a><nav aria-label="Primary"><a href="/#projects">Game Project</a><a href="/#research">3D &amp; Research</a><a href="/#about">About</a><a href="/#contact">Contact <Arrow/></a></nav></div></header>
}
function Card({p}: {p:Project}) {
  return <a className="card" href={'/projects/'+p.slug}><article><div className="frame"><Shot p={p} small/></div><div className="card-body"><small>{p.kind} <b>·</b> {p.format}</small><div className="card-title"><h3>{p.title}</h3><Arrow/></div><p>{p.summary}</p></div></article></a>
}
function FeaturedGame({p}: {p:Project}) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setReduced(preference.matches)
    preference.addEventListener('change', change)
    return () => preference.removeEventListener('change', change)
  }, [])
  useEffect(() => {
    const player = video.current
    if (!player) return
    if (reduced) {
      player.pause()
      player.load()
    } else {
      player.play().catch(() => setPlaying(false))
    }
  }, [reduced])
  function togglePlayback() {
    const player = video.current
    if (!player) return
    if (player.paused) player.play().catch(() => setPlaying(false))
    else player.pause()
  }
  return <figure className="feature">
    <div className="feature-image">
      {failed ? <Shot p={p} eager/> : <>
        <video ref={video} src={p.featuredVideo ?? p.video} muted loop playsInline autoPlay={!reduced} preload={reduced?'none':'metadata'}
          poster={'/media/'+p.image+'.webp'} aria-label={p.title+' gameplay'} onError={()=>setFailed(true)}
          onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
        <button className="playback" onClick={togglePlayback} aria-label={(playing?'Pause':'Play')+' featured gameplay'}>{playing?'Pause':'Play'}</button>
      </>}
    </div>
    <figcaption><a className="feature-link" href={'/projects/'+p.slug}><span><small>Featured game</small><strong>{p.title}</strong></span><Arrow/></a></figcaption>
  </figure>
}
function Home() {
  const city = projects[0]
  const [zoneUnlocked, setZoneUnlocked] = useState(false)
  const zone = useRef<HTMLElement>(null)
  function focusZone() {
    zone.current?.focus({preventScroll: true})
    zone.current?.scrollIntoView({block: 'center', behavior: 'instant'})
  }
  useLayoutEffect(() => {
    if (zoneUnlocked) focusZone()
  }, [zoneUnlocked])
  return <>
    <section className="hero"><div><p className="eyebrow"><i/> Game design portfolio</p><h1>Hi, I’m<br/><em>To Khanh Duy.</em></h1><h2>Game Designer &amp; Gameplay Programmer</h2><p>I build gameplay systems and interactive prototypes, with a focus on simulation, strategy, and game mechanics.</p><div className="actions"><Button href="#projects">View Projects</Button><Button secondary href="#contact">Contact</Button></div></div>
    <FeaturedGame p={city}/></section>
    <section id="projects"><div className="section-heading"><h2>Game Project</h2><span>Unity</span></div><div className="grid">{projects.slice(0,2).map(p=><Card key={p.slug} p={p}/>)}</div>
    <div className="section-heading second"><h2 id="research">3D &amp; Research</h2></div><div className="grid other">{projects.slice(2).map(p=><Card key={p.slug} p={p}/>)}</div></section>
<div className="end-grid"><section id="about"><h2>About me</h2><p>My background is in game design at RMIT University Vietnam. I like working on the rules behind a game, from how a building finds its plot to how an army decides to retreat.</p></section><section id="contact"><h2>Contact</h2><p>Email me at {email}</p><a href={linkedin}>My LinkedIn profile <Arrow/></a><a href="https://blueskyvl123.itch.io/">My games on itch.io <Arrow/></a></section></div>
    <div className="test-zone-entry">
      <button type="button" aria-controls="test-zone" aria-expanded={zoneUnlocked}
        onClick={() => zoneUnlocked ? focusZone() : setZoneUnlocked(true)}><Arrow/>Test Zone</button>
    </div>
    <section ref={zone} id="test-zone" hidden={!zoneUnlocked} aria-labelledby="thank-you" tabIndex={-1}>
      <div><h2 id="thank-you">Thank you for reading my portfolio</h2>
      <p><u>You can freely interact with the effects here</u></p></div>
    </section>
  </>
}
function Detail({p}: {p:Project}) {
  const [videoFailed,setVideoFailed] = useState(false)
  return <div className="detail"><a className="back" href="/#projects">← Back to Projects</a><small>{p.kind} <b>·</b> {p.format}</small><h1>{p.title}</h1><div className="detail-grid"><div className="media">{p.video && !videoFailed ? <video controls playsInline preload="none" poster={'/media/'+p.image+'.webp'} aria-label={p.title+' video'} src={p.video} onError={()=>setVideoFailed(true)}/> : (!p.titleScreen || !p.video) && <Shot p={p} eager/>}{videoFailed && <p>The video is unavailable.</p>}</div><div className="overview"><p>{p.description}</p><div className="actions">{p.links.map(([label,url],i)=><Button key={url} href={url} secondary={i>0}>{label}</Button>)}</div></div></div>
    {p.titleScreen && <div className={'gallery'+(p.video?' paired':'')}>
      {p.video && <figure><Shot p={p}/><figcaption>City layout and stat indicators</figcaption></figure>}
      <figure><img src={'/media/'+p.titleScreen.image+'.webp'} alt={p.titleScreen.alt} loading="lazy"/><figcaption>{p.title} title screen</figcaption></figure>
    </div>}
    {p.notes.length>0 && <section className="notes"><h2>My Contribution</h2><div>{p.notes.map(([title,body])=><section key={title}><h3>{title}</h3><p>{body}</p></section>)}</div></section>}{p.credit && <p className="credit">{p.credit}</p>}</div>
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
