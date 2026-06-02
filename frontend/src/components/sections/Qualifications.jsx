import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const education = [
  {
    role: 'Software Development & Systems Architecture',
    company: 'Self-Directed & Professional Mentorship',
    period: '2023 - Present',
    desc: 'Deep-dive into advanced web architectures, database optimization, and mobile app design. Built production-level applications using modern tech stacks like MERN and React Native.',
    icon: '🎓'
  },
  {
    role: 'Full Stack Web Development & Mobile Engineering',
    company: 'Certifications (Udemy, freeCodeCamp, Coursera)',
    period: '2022 - 2024',
    desc: 'Completed specialized coursework covering front-end libraries, relational and non-relational database design, server-side APIs, and security best practices.',
    icon: '📜'
  }
]

const experience = [
  {
    role: 'Full-Stack Developer & Freelancer',
    company: 'Independent Projects',
    period: '2024 - Present',
    desc: 'Architected and launched web and mobile platforms like TAIFA LINK AgriHealth. Handled complete lifecycles from UI wireframing in Figma to cloud hosting configuration on Vercel and Render.',
    icon: '💻'
  },
  {
    role: 'Tech Content Creator',
    company: 'YouTube (@newtonjs_software_engineer) & TikTok',
    period: '2025 - Present',
    desc: 'Produce weekly educational videos, quick coding tips, and engineering walkthroughs. Building a community of developers and teaching core software concepts with engaging content.',
    icon: '🎬'
  }
]

export default function Qualifications() {
  const [activeTab, setActiveTab] = useState('experience')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const list = activeTab === 'experience' ? experience : education

  return (
    <section id="qualifications" className="py-28 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="mb-12 text-center md:text-left">
          <div className="section-label mb-3">Timeline</div>
          <h2 style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 'clamp(1.8rem, 4vw, 3rem)', letterSpacing: '-0.02em', color: '#f0ebe4' }}>
            Qualifications & <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        {/* Tab Toggle */}
        <div className="flex justify-center md:justify-start gap-4 mb-10">
          <button
            onClick={() => setActiveTab('experience')}
            className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
              activeTab === 'experience'
                ? 'btn-primary'
                : 'glass text-orange-400/70 border border-orange-500/10 hover:border-orange-500/30'
            }`}
          >
            💼 Work Experience
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
              activeTab === 'education'
                ? 'btn-primary'
                : 'glass text-orange-400/70 border border-orange-500/10 hover:border-orange-500/30'
            }`}
          >
            🎓 Education & Training
          </button>
        </div>

        {/* Timeline Grid */}
        <div className="relative border-l-2 border-orange-500/20 ml-4 md:ml-6 pl-6 md:pl-10 space-y-10">
          <AnimatePresence mode="wait">
            {list.map((item, idx) => (
              <motion.div
                key={`${activeTab}-${idx}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Timeline Node Dot Icon */}
                <div
                  className="absolute -left-[38px] md:-left-[54px] w-8 h-8 rounded-full flex items-center justify-center text-sm glass transition-transform duration-300 group-hover:scale-110 border-2"
                  style={{
                    borderColor: 'rgba(249,115,22,0.4)',
                    background: '#0c0c0f',
                    boxShadow: '0 0 15px rgba(249,115,22,0.1)'
                  }}
                >
                  {item.icon}
                </div>

                {/* Glassmorphic timeline card */}
                <div
                  className="glass rounded-2xl p-6 transition-all duration-300 group-hover:translate-x-2"
                  style={{
                    borderColor: 'rgba(249,115,22,0.12)',
                    boxShadow: '0 10px 30px rgba(12,12,15,0.2)'
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: '#f0ebe4' }}>{item.role}</h3>
                      <span className="mono text-xs text-orange-400/80">{item.company}</span>
                    </div>
                    <span
                      className="mono text-[10px] px-3 py-1 rounded-full self-start md:self-center"
                      style={{
                        background: 'rgba(249,115,22,0.08)',
                        color: 'rgba(249,115,22,0.85)',
                        border: '1px solid rgba(249,115,22,0.18)'
                      }}
                    >
                      {item.period}
                    </span>
                  </div>
                  <p style={{ fontWeight: 300, fontSize: '0.85rem', color: '#b5a89a', lineHeight: 1.7 }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
