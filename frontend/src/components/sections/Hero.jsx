import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const roles = ['Software Developer', 'App & Web Engineer', 'Tech Content Creator', 'Full Stack Builder', 'Open Source Contributor']

function Typed({ words }) {
  const [idx, setIdx] = useState(0)
  const [sub, setSub] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[idx]
    const t = setTimeout(() => {
      if (!del && sub === word.length) { setTimeout(() => setDel(true), 1800); return }
      if (del && sub === 0) { setDel(false); setIdx(i => (i+1)%words.length); return }
      setSub(s => s + (del ? -1 : 1))
    }, del ? 40 : 80)
    return () => clearTimeout(t)
  }, [sub, del, idx, words])
  return <span>{words[idx].substring(0, sub)}<span className="cursor">_</span></span>
}

const stagger = { hidden:{}, show:{ transition:{ staggerChildren:0.12, delayChildren:0.2 } } }
const item = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:0.65, ease:[0.22,1,0.36,1] } } }

const socials = [
  { name:'GitHub', href:'https://github.com/NewtonjoshuaS', icon:'🐙' },
  { name:'YouTube', href:'https://youtube.com/@newtonjs_software_engineer-g8n', icon:'▶️' },
  { name:'TikTok', href:'https://www.tiktok.com/@newtonjs.software.enginr', icon:'🎵' },
  { name:'LinkedIn', href:'https://www.linkedin.com/in/newton-joshua-184747307', icon:'💼' },
  { name:'Instagram', href:'https://www.instagram.com/newtonjs.software.engineer', icon:'📸' },
]

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6 relative">
      <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-4xl mx-auto text-center w-full">
        {/* Code comment eyebrow */}
        <motion.div variants={item} className="mb-5 flex justify-center">
          <span className="mono text-xs px-3 py-1.5 rounded-full" style={{ background:'rgba(249,115,22,0.08)', color:'rgba(249,115,22,0.6)', border:'1px solid rgba(249,115,22,0.15)' }}>
            // Software Developer · Apps & Websites
          </span>
        </motion.div>

        <motion.h1 variants={item}
          style={{ fontFamily:'Space Grotesk', fontWeight:700, fontSize:'clamp(2.5rem,6vw,5rem)', lineHeight:1.1, letterSpacing:'-0.025em', color:'#f0ebe4' }}
          className="mb-4">
          Newton <span className="gradient-text">Joshua</span>
        </motion.h1>

        <motion.p variants={item} className="mono text-lg mb-5" style={{ color:'#f97316', height:28 }}>
          <Typed words={roles} />
        </motion.p>

        <motion.p variants={item}
          style={{ fontWeight:300, fontSize:'0.95rem', color:'#6b5a48', maxWidth:500, margin:'0 auto 2rem', lineHeight:1.75 }}>
          I build sleek, performant applications and websites. I create educational tech content on YouTube and TikTok, sharing engineering insights with a growing developer community.
        </motion.p>

        {/* Social links */}
        <motion.div variants={item} className="flex flex-wrap gap-2 justify-center mb-8">
          {socials.map((s, i) => (
            <motion.a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
              whileHover={{ scale:1.08, y:-2 }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium glass transition-colors duration-200 hover:text-orange-400"
              style={{ color:'#6b5a48' }}>
              <span>{s.icon}</span> {s.name}
            </motion.a>
          ))}
        </motion.div>

        <motion.div variants={item} className="flex flex-wrap gap-3 justify-center mb-14">
          <motion.a href="#projects" whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
            className="btn-primary px-8 py-3 rounded-lg text-sm">View Projects</motion.a>
          <motion.a href="#contact" whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
            className="btn-outline px-8 py-3 rounded-lg text-sm">Get In Touch</motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-lg mx-auto">
          {[['Apps','Built'], ['Videos','Created'], ['Followers','Growing'], ['Open Source','Contributor']].map(([v, l], i) => (
            <div key={i} className="glass rounded-xl p-3 text-center">
              <div style={{ fontFamily:'Space Mono', fontWeight:700, fontSize:'0.85rem', color:'#f97316' }}>{v}</div>
              <div style={{ fontSize:'0.65rem', color:'#3a2e22', marginTop:2, letterSpacing:'0.08em', textTransform:'uppercase' }}>{l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
