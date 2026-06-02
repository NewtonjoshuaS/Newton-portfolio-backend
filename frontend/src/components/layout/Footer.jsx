import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer initial={{ opacity:0 }} whileInView={{ opacity:1 }} transition={{ duration:0.7 }} viewport={{ once:true }}
      className="border-t py-10 px-6" style={{ borderColor:'rgba(249,115,22,0.1)' }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded flex items-center justify-center" style={{ background:'linear-gradient(135deg,#f97316,#ea580c)' }}>
            <span className="mono text-white font-bold text-[10px]">NJ</span>
          </div>
          <span style={{ fontWeight:600, fontSize:'0.875rem', color:'#6b5a48' }}>Newton Joshua</span>
        </div>
        <div className="flex gap-5">
          {[
            { n:'GitHub', h:'https://github.com/NewtonjoshuaS' },
            { n:'YouTube', h:'https://youtube.com/@newtonjs_software_engineer-g8n' },
            { n:'LinkedIn', h:'https://www.linkedin.com/in/newton-joshua-184747307' },
          ].map(s => (
            <a key={s.n} href={s.h} target="_blank" rel="noopener noreferrer"
              style={{ fontSize:'0.8rem', color:'#3a2e22' }} className="hover:text-orange-400 transition-colors">{s.n}</a>
          ))}
        </div>
        <p className="mono" style={{ fontSize:'0.72rem', color:'#2a2018' }}>© 2026 Newton Joshua</p>
      </div>
    </motion.footer>
  )
}
