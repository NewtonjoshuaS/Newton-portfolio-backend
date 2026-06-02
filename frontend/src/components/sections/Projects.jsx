import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const GITHUB_USER = 'NewtonjoshuaS'

const featured = [
  {
    title:'TAIFA LINK AgriHealth',
    desc:'Agricultural marketplace platform connecting farmers, buyers, and health services. Full MVP with product listings, user authentication, and admin dashboard.',
    tags:['React','Node.js','MongoDB','Express'],
    link:'https://github.com/NewtonjoshuaS/taifalink',
    accent:'#f97316', status:'Active',
  },
  {
    title:'Software Engineering YouTube',
    desc:'Educational tech channel (@newtonjs_software_engineer) covering software development tutorials, app builds, and engineering concepts for aspiring developers.',
    tags:['YouTube','Teaching','Software Eng.','Content'],
    link:'https://youtube.com/@newtonjs_software_engineer-g8n',
    accent:'#fb923c', status:'Live',
  },
  {
    title:'Developer Portfolio',
    desc:'A personal portfolio website showcasing projects, skills, and work — built with React, Vite, and Tailwind. Deployed on Vercel (frontend) and Render (backend).',
    tags:['React','Vite','Tailwind','Vercel','Render'],
    link:'#',
    accent:'#fbbf24', status:'Deployed',
  },
  {
    title:'TikTok Dev Content',
    desc:'Short-form software engineering content on TikTok (@newtonjs.software.enginr) — quick coding tips, project walkthroughs, and developer life.',
    tags:['TikTok','Content', 'Coding Tips'],
    link:'https://www.tiktok.com/@newtonjs.software.enginr',
    accent:'#f97316', status:'Active',
  },
]

export default function Projects() {
  const [projects, setProjects] = useState(featured)
  const [ref, inView] = useInView({ triggerOnce:true, threshold:0.1 })

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=3`)
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const accs = ['#f97316','#fb923c','#fbbf24']
          const extra = data.map((r,i) => ({ title:r.name, desc:r.description||'GitHub repository', tags:(r.topics||[]).slice(0,4), link:r.html_url, accent:accs[i%3], status:'GitHub', stars:r.stargazers_count }))
          setProjects([...featured, ...extra])
        }
      }).catch(()=>{})
  }, [])

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div ref={ref} initial={{ opacity:0, y:24 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.7 }} className="mb-12">
          <div className="section-label mb-3">Work</div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 style={{ fontFamily:'Space Grotesk', fontWeight:700, fontSize:'clamp(1.8rem,4vw,3rem)', letterSpacing:'-0.02em', color:'#f0ebe4' }}>
              Projects & <span className="gradient-text">Builds</span>
            </h2>
            <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer"
              className="btn-outline px-4 py-2 rounded-lg text-sm flex items-center gap-1.5">
              All Repos →
            </a>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }}
              transition={{ duration:0.6, delay:(i%4)*0.08, ease:[0.22,1,0.36,1] }}
              viewport={{ once:true }}
              whileHover={{ y:-8, boxShadow:`0 20px 50px ${p.accent}18` }}
              className="glass rounded-2xl overflow-hidden flex flex-col"
              style={{ borderColor:`${p.accent}18`, transition:'transform 0.3s ease, box-shadow 0.3s ease' }}>
              <div className="h-0.5" style={{ background:`linear-gradient(90deg,${p.accent},${p.accent}40)` }} />
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-3">
                  <span className="mono text-[10px] px-2 py-0.5 rounded-full"
                    style={{ background:`${p.accent}15`, color:p.accent, border:`1px solid ${p.accent}25` }}>{p.status}</span>
                  {p.stars !== undefined && <span className="mono text-xs" style={{ color:'#3a2e22' }}>★ {p.stars}</span>}
                </div>
                <h3 style={{ fontWeight:700, fontSize:'1rem', color:'#f0ebe4', marginBottom:8 }}>{p.title}</h3>
                <p style={{ fontWeight:300, fontSize:'0.82rem', color:'#6b5a48', lineHeight:1.65, flexGrow:1 }}>{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 my-4">
                  {p.tags.map(t => (
                    <span key={t} className="mono text-[10px] px-2 py-0.5 rounded"
                      style={{ background:`${p.accent}10`, color:`${p.accent}cc`, border:`1px solid ${p.accent}15` }}>{t}</span>
                  ))}
                </div>
                <a href={p.link} target="_blank" rel="noopener noreferrer"
                  className="text-xs font-semibold flex items-center gap-1 pt-3 border-t transition-opacity hover:opacity-80"
                  style={{ color:p.accent, borderColor:`${p.accent}15` }}>
                  View →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
