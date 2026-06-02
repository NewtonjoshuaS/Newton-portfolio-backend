import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const stack = [
  { group:'Frontend', items:['React', 'HTML/CSS', 'JavaScript', 'Tailwind CSS'] },
  { group:'Backend', items:['Node.js', 'Express', 'REST APIs', 'Firebase'] },
  { group:'Mobile', items:['React Native', 'Android', 'iOS Concepts'] },
  { group:'Tools', items:['Git & GitHub', 'Vercel', 'Render', 'Figma'] },
]

const traits = [
  { icon:'⚡', title:'Fast Delivery', desc:'I ship clean, production-ready code quickly without cutting corners on quality.' },
  { icon:'📱', title:'App Development', desc:'Native-feel mobile apps and web applications built with modern frameworks and best practices.' },
  { icon:'🎬', title:'Content Creator', desc:'Sharing software engineering knowledge through YouTube and TikTok — teaching while building.' },
  { icon:'🔧', title:'Problem Solver', desc:'Every challenge is a puzzle. I break problems down, prototype fast, and iterate to the best solution.' },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce:true, threshold:0.1 })
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div ref={ref} initial={{ opacity:0, y:24 }} animate={inView?{opacity:1,y:0}:{}}
          transition={{ duration:0.7 }} className="mb-16">
          <div className="section-label mb-3">About Me</div>
          <h2 style={{ fontFamily:'Space Grotesk', fontWeight:700, fontSize:'clamp(1.8rem,4vw,3rem)', letterSpacing:'-0.02em', color:'#f0ebe4' }} className="mb-5">
            Building the web,<br /><span className="gradient-text">one app at a time.</span>
          </h2>
          <p style={{ fontWeight:300, fontSize:'0.95rem', color:'#b5a89a', maxWidth:520, lineHeight:1.8 }}>
            I'm a Software Developer specializing in apps and websites, with a growing presence as a tech educator. 
            I build with passion and ship with purpose — whether it's a full-stack platform or a helpful coding tutorial.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Traits */}
          <div className="grid grid-cols-1 gap-4">
            {traits.map((t, i) => (
              <motion.div key={i}
                initial={{ opacity:0, x:-24 }} whileInView={{ opacity:1, x:0 }}
                transition={{ duration:0.6, delay:i*0.1, ease:[0.22,1,0.36,1] }}
                viewport={{ once:true }}
                whileHover={{ x:6 }}
                className="glass rounded-2xl p-5 flex gap-4">
                <span style={{ fontSize:'1.5rem', flexShrink:0, marginTop:2 }}>{t.icon}</span>
                <div>
                  <div style={{ fontWeight:700, fontSize:'0.9rem', color:'#f0ebe4', marginBottom:4 }}>{t.title}</div>
                  <p style={{ fontWeight:300, fontSize:'0.82rem', color:'#b5a89a', lineHeight:1.65 }}>{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tech stack */}
          <motion.div initial={{ opacity:0, x:24 }} whileInView={{ opacity:1, x:0 }}
            transition={{ duration:0.7 }} viewport={{ once:true }}>
            <div className="section-label mb-5">Tech Stack</div>
            <div className="space-y-5">
              {stack.map((s, i) => (
                <motion.div key={i} initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }}
                  transition={{ duration:0.5, delay:i*0.08 }} viewport={{ once:true }}>
                  <div className="mono text-xs mb-2" style={{ color:'rgba(249,115,22,0.5)' }}>{s.group}/</div>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map(item => (
                      <span key={item} className="text-xs px-3 py-1.5 rounded-lg font-medium"
                        style={{ background:'rgba(249,115,22,0.08)', color:'rgba(249,115,22,0.85)', border:'1px solid rgba(249,115,22,0.18)' }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
