import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Gamepad2, BriefcaseBusiness, Trophy, MapPin, ExternalLink, Headphones, Sparkles, Moon, Sun } from 'lucide-react';

import { projects, experiences, skills, training, recognition } from './portfolioData';

function Heading({tag,title,subtitle}){return <div className="section-heading"><span className="eyebrow">{tag}</span><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div>}
function Tree({className=''}){return <div className={`tree ${className}`} aria-hidden="true"><span className="tree-top"/><span className="tree-trunk"/><span className="tree-pot"/></div>}
function ProjectCard({project:p,index:i}){
 return <motion.article className="project-card pixel-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}>
   <div className={`project-art art-${i}`}><img src={`${import.meta.env.BASE_URL}projects/${p.image}`} alt={`${p.name} project preview`} loading="lazy"/><small>PROJECT {String(i+1).padStart(2,'0')}</small></div>
   <div className="project-content"><div className="project-meta"><span>{p.status}</span><span>{String(i+1).padStart(2,'0')}</span></div><h3>{p.name}</h3><h4>{p.type}</h4><p>{p.description}</p>{p.stack&&<div className="stack-label">{p.stack}</div>}{p.url&&<a className="text-link" href={p.url} target="_blank" rel="noreferrer">VISIT PROJECT <ExternalLink size={14}/></a>}</div>
 </motion.article>
}
function MusicPlayer(){
 const audioRef=useRef(null);
 const [isMuted,setIsMuted]=useState(true);
 useEffect(()=>{
  const audio=audioRef.current;
  if(!audio)return;
  audio.muted=true;
  audio.volume=.85;
  const start=()=>audio.play().catch(()=>{});
  start();
  document.addEventListener('pointerdown',start,{once:true});
  return()=>document.removeEventListener('pointerdown',start);
 },[]);
 const toggleMute=()=>{
  const audio=audioRef.current;
  if(!audio)return;
  if(audio.muted){
   audio.muted=false;
   audio.volume=.85;
   audio.play().catch(()=>{});
   setIsMuted(false);
  }else{
   audio.muted=true;
   setIsMuted(true);
  }
 };
 return <div className="music-player-controls"><audio ref={audioRef} src={`${import.meta.env.BASE_URL}bob-marley-i-shot-the-sheriff.m4a`} autoPlay loop muted playsInline preload="auto"/><button className="sound-toggle" type="button" onClick={toggleMute} aria-label={isMuted?'Unmute music':'Mute music'}>{isMuted?'UNMUTE':'MUTE'} <span aria-hidden="true">{isMuted?'🔇':'🔊'}</span></button></div>;
}export default function App(){
 const [menuOpen,setMenuOpen]=useState(false);
 const [theme,setTheme]=useState(()=>{try{return window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}catch{return 'light';}});
 useEffect(()=>{document.documentElement.dataset.theme=theme; document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#111b17':'#d8e8dc');},[theme]);
 useEffect(()=>{try{const mq=window.matchMedia('(prefers-color-scheme: dark)'); const onChange=e=>setTheme(e.matches?'dark':'light'); mq.addEventListener('change',onChange); return()=>mq.removeEventListener('change',onChange);}catch{return undefined;}},[]);
 const nav=[['About','#about'],['Journey','#journey'],['Projects','#projects'],['Beyond code','#music'],['Skills','#skills'],['Contact','#contact']];
 const goTo=id=>{document.querySelector(id)?.scrollIntoView({behavior:'smooth'});setMenuOpen(false)};
 return <main>
  <header className="topbar"><a className="brand" href="#home" onClick={e=>{e.preventDefault();goTo('#home')}}><span className="brand-mark">S</span><span>SAMUEL<span className="brand-dot">.</span></span></a><button className="menu-toggle" aria-expanded={menuOpen} aria-controls="site-nav" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button><nav id="site-nav" className={menuOpen?'nav-links open':'nav-links'}>{nav.map(([label,href])=><a key={href} href={href} onClick={e=>{e.preventDefault();goTo(href)}}>{label}</a>)}</nav><div className="top-actions"><button className="theme-toggle" type="button" onClick={()=>setTheme(t=>t==='dark'?'light':'dark')} aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'} title={theme==='dark'?'Light mode':'Dark mode'}>{theme==='dark'?<Sun size={16}/>:<Moon size={16}/>}</button><a className="top-contact" href="#contact">LET'S TALK <ArrowUpRight size={15}/></a></div></header>
  <section className="hero" id="home">
   <div className="plaza-art" aria-hidden="true"/>
   <div className="hero-copy">
    <p className="pixel-kicker">A SOFTWARE DEVELOPER'S PORTFOLIO</p>
    <h1>SAMUEL'S<br/><em>WORLD</em></h1>
    <p className="hero-role">PORTFOLIO</p>
    <a className="play-button" href="#about">PLAY <ArrowDown size={18}/></a>
   </div>
   <div className="hero-footer"><span>Explore the world below</span><a href="https://www.linkedin.com/in/adamolekun-samuel-5877551a2/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a></div>
  </section>
  <section className="section-wrap about" id="about"><div className="section-inner about-layout"><div><Heading tag="01 / ABOUT ME" title="The player behind the pixels." subtitle="A little about the person building this world."/><p className="body-copy">I'm Samuel Oluwateniola Adamolekun, a software developer who enjoys building practical digital solutions at the intersection of technology, business and creativity.</p><p className="body-copy">I build frontend and backend web applications using React, Next.js, Python, Flask and PostgreSQL. I also explore Solidity and emerging technologies. Beyond code, I enjoy music, movies, football, fashion and entrepreneurship, and I follow politics, economics and taxation.</p><p className="body-copy">I'm always learning and looking for ways to turn ideas into useful products across industries.</p><div className="location-chip"><MapPin size={15}/> NIGERIA</div></div><div className="about-card pixel-card"><div className="card-topline"><span>PLAYER PROFILE</span><span>LVL. 01</span></div><div className="profile-avatar">S<span>✦</span></div><h3>Samuel Adamolekun</h3><p>Developer · Creator · Lifelong learner</p><div className="profile-stats"><div><b>35+</b><small>PROJECTS</small></div><div><b style={{fontSize:'40px',paddingBottom:'24px'}}>∞</b><small>CURIOSITY</small></div><div><b>01</b><small>JOURNEY</small></div></div></div></div></section>
  <section className="section-wrap journey" id="journey"><div className="section-inner"><Heading tag="02 / MY JOURNEY" title="Places that shaped my path." subtitle="Every stop taught me something new."/><div className="journey-list">{experiences.map((x,i)=><motion.article className="journey-item pixel-card" key={x.role} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="journey-icon">{i===0?<BriefcaseBusiness/>:<Code2/>}</div><div><span className="item-index">CHECKPOINT 0{i+1}</span><h3>{x.role}</h3><h4>{x.place}</h4><p>{x.note}</p></div><span className="checkpoint">✦</span></motion.article>)}</div></div></section>
  <section className="section-wrap projects" id="projects">
    <div className="section-inner">
      <Heading tag="03 / PROJECTS" title="Things I've brought to life." subtitle="A few builds, experiments and ideas from the workshop."/>
      <div className="project-grid">{projects.map((p,i)=><ProjectCard key={p.name} project={p} index={i}/>)}</div>
    </div>
  </section>
  <section className="section-wrap music" id="music"><div className="section-inner music-panel"><div className="music-copy"><Heading tag="04 / BEYOND CODE" title="Life has a soundtrack." subtitle="The creative side of the player."/><p className="body-copy">Technology is one way I express creativity. Music is another. This space is reserved for the sounds, artists and musical interests that inspire me beyond the screen.</p><div className="now-playing"><span className="now-playing-label"><Sparkles size={15}/> NOW PLAYING</span><strong>I SHOT THE SHERIFF</strong><span>BOB MARLEY</span></div></div><div className="music-visual"><div className="record-scene"><div className="record"><div className="record-label"><img className="record-artist" src={`${import.meta.env.BASE_URL}bob-marley.jpg`} alt="Bob Marley" /></div></div><div className="sound-bars">{Array.from({length:12},(_,i)=><i key={i}/>)}</div><div className="music-caption"><Headphones size={16}/> I SHOT THE SHERIFF - BOB MARLEY</div></div><MusicPlayer/></div></div></section>
  <section className="section-wrap skills" id="skills"><div className="section-inner"><Heading tag="05 / INVENTORY" title="Tools in my backpack." subtitle="Technologies and tools I use, explore and keep learning."/><p className="focus-summary">My focus areas include responsive web interfaces, backend logic and APIs, and database design and querying with MySQL and PostgreSQL.</p><div className="skill-grid">{skills.map((s,i)=><div className="skill-tile pixel-card" key={s}><span className="skill-number">0{i+1}</span><Code2 size={19}/><strong>{s}</strong><span className="skill-status">UNLOCKED</span></div>)}</div></div></section>
  <section className="section-wrap achievements">
    <div className="section-inner achievement-panel pixel-card">
      <div>
        <Heading tag="06 / ACHIEVEMENTS" title="Milestones along the way." subtitle="A few moments and learning milestones worth celebrating."/>
        <div className="achievement-list">
          <h3>Awards &amp; recognition</h3>
          {recognition.map(([title,detail])=><div key={title}><Trophy/><span><b>{title}</b><small>{detail}</small></span></div>)}
        </div>
      </div>
      <div className="achievement-list">
        <h3>Certifications &amp; training</h3>
        {training.map(([title,detail])=><div key={title}><Sparkles/><span><b>{title}</b><small>{detail}</small></span></div>)}
      </div>
    </div>
  </section>
  <footer className="section-wrap footer" id="contact"><div className="section-inner footer-inner"><span className="eyebrow">FINAL CHECKPOINT</span><h2>Have a good idea?<br/><em>Let's build it.</em></h2><p>I'm always interested in meaningful projects, collaborations and opportunities to learn.</p><a className="play-button" href="mailto:kingteni3000@gmail.com"><Mail size={18}/> EMAIL ME <ArrowUpRight size={17}/></a><div className="social-links"><a href="https://github.com/Adamsteni" target="_blank" rel="noreferrer"><Github/> GitHub</a><a href="https://www.linkedin.com/in/adamolekun-samuel-5877551a2/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a></div><div className="copyright">© {new Date().getFullYear()} SAMUEL ADAMOLEKUN <span>BUILT WITH CURIOSITY & CODE ✦</span></div></div></footer>
 </main>;
}
