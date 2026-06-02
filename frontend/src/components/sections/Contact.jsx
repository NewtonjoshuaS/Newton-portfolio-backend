import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import axios from 'axios'

const contactLinks = [
  { label:'LinkedIn', val:'Newton Joshua', href:'https://www.linkedin.com/in/newton-joshua-184747307', icon:'💼' },
  { label:'GitHub', val:'NewtonjoshuaS', href:'https://github.com/NewtonjoshuaS', icon:'🐙' },
  { label:'YouTube', val:'@newtonjs_software_engineer', href:'https://youtube.com/@newtonjs_software_engineer-g8n', icon:'▶️' },
  { label:'TikTok', val:'@newtonjs.software.enginr', href:'https://www.tiktok.com/@newtonjs.software.enginr', icon:'🎵' },
  { label:'Instagram', val:'@newtonjs.software.engineer', href:'https://www.instagram.com/newtonjs.software.engineer', icon:'📸' },
]

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', message:'' })
  const [status, setStatus] = useState('idle')
  const [ref, inView] = useInView({ triggerOnce:true, threshold:0.1 })

  const send = async () => {
    if (!form.name || !form.email || !form.message) return
    setStatus('loading')
    try {
      await axios.post('/api/messages', form)
      setStatus('success')
      setForm({ name:'', email:'', message:'' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch { setStatus('error'); setTimeout(() => setStatus('idle'), 3000) }
  }

  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div ref={ref} initial={{ opacity:0, y:24 }} animate={inView?{opacity:1,y:0}:{}} transition={{ duration:0.7 }} className="mb-12">
          <div className="section-label mb-3">Contact</div>
          <h2 style={{ fontFamily:'Space Grotesk', fontWeight:700, fontSize:'clamp(1.8rem,4vw,3rem)', letterSpacing:'-0.02em', color:'#f0ebe4' }}>
            Let's Build <span className="gradient-text">Something.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div initial={{ opacity:0, x:-24 }} whileInView={{ opacity:1, x:0 }} transition={{ duration:0.6 }} viewport={{ once:true }} className="space-y-3">
            {contactLinks.map((c, i) => (
              <motion.a key={i} href={c.href} target="_blank" rel="noopener noreferrer"
                whileHover={{ x:5 }} className="flex items-center gap-4 glass rounded-xl p-4" style={{ textDecoration:'none' }}>
                <span style={{ fontSize:'1.3rem' }}>{c.icon}</span>
                <div>
                  <div className="section-label" style={{ fontSize:'0.6rem', marginBottom:2 }}>{c.label}</div>
                  <div style={{ fontWeight:500, fontSize:'0.85rem', color:'#f3efe9' }}>{c.val}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.div initial={{ opacity:0, x:24 }} whileInView={{ opacity:1, x:0 }} transition={{ duration:0.6 }} viewport={{ once:true }}
            className="glass rounded-2xl p-6 relative">
            <AnimatePresence>
              {status === 'success' && (
                <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                  className="absolute inset-0 glass rounded-2xl flex flex-col items-center justify-center z-10 gap-3">
                  <span style={{ fontSize:'2.5rem' }}>🚀</span>
                  <p style={{ fontWeight:700, color:'#f97316' }}>Message Sent!</p>
                  <p style={{ fontSize:'0.8rem', color:'#e2dcd5' }}>I'll get back to you soon.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              {[['Name','name','text','Your name'],['Email','email','email','your@email.com']].map(([l,n,t,ph]) => (
                <div key={n}>
                  <label className="section-label block mb-1.5" style={{ fontSize:'0.6rem' }}>{l}</label>
                  <input name={n} type={t} placeholder={ph} value={form[n]}
                    onChange={e => setForm({...form,[n]:e.target.value})}
                    className="field-input w-full px-4 py-2.5 rounded-xl text-sm" />
                </div>
              ))}
              <div>
                <label className="section-label block mb-1.5" style={{ fontSize:'0.6rem' }}>Message</label>
                <textarea name="message" rows={4} placeholder="Project idea, collaboration, or just saying hi..."
                  value={form.message} onChange={e => setForm({...form,message:e.target.value})}
                  className="field-input w-full px-4 py-2.5 rounded-xl text-sm resize-none" />
              </div>
              {status === 'error' && <p style={{ color:'#f87171', fontSize:'0.8rem' }}>Failed. Try again.</p>}
              <motion.button onClick={send} disabled={status==='loading'}
                whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }}
                className="btn-primary w-full py-3 rounded-xl text-sm disabled:opacity-50">
                {status === 'loading' ? 'Sending...' : 'Send Message →'}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
