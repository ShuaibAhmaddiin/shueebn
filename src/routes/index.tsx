import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: TibtaanHome,
})

/* ──────────────────────────────────────────────
   SVG decorations
────────────────────────────────────────────── */
function StarOrnament({ size = 48, color = '#c9a84c', opacity = 1, className = '' }: {
  size?: number; color?: string; opacity?: number; className?: string
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} style={{ opacity }}>
      <g fill={color} fillRule="evenodd">
        <polygon points="50,5 61,35 95,35 68,57 79,91 50,70 21,91 32,57 5,35 39,35" opacity="0.7" />
        <polygon points="50,18 57,38 78,38 62,50 68,72 50,59 32,72 38,50 22,38 43,38" />
      </g>
    </svg>
  )
}

function GeomRing({ size = 200 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" className="star-spin">
      <g fill="none" stroke="#c9a84c" strokeWidth="0.8" opacity="0.5">
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
          const rad = (deg * Math.PI) / 180
          const x1 = 100 + 80 * Math.cos(rad)
          const y1 = 100 + 80 * Math.sin(rad)
          const x2 = 100 + 95 * Math.cos(rad)
          const y2 = 100 + 95 * Math.sin(rad)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        })}
        <circle cx="100" cy="100" r="80" />
        <circle cx="100" cy="100" r="65" />
        <circle cx="100" cy="100" r="50" strokeDasharray="4 8" />
        <polygon points="100,20 178,60 178,140 100,180 22,140 22,60" />
        <polygon points="100,35 165,70 165,130 100,165 35,130 35,70" />
      </g>
    </svg>
  )
}

/* ──────────────────────────────────────────────
   Sections
────────────────────────────────────────────── */
function Navbar() {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(15,48,39,0.94)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(201,168,76,0.18)',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '0 1.5rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 68,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <StarOrnament size={28} />
          <span style={{
            fontFamily: "'Cinzel', serif",
            fontWeight: 700,
            fontSize: '1.3rem',
            letterSpacing: '0.06em',
            color: '#f5e6b8',
          }}>TIBTAAN</span>
        </div>

        {/* Nav links */}
        <div className="nav-links" style={{ display: 'flex', gap: '2rem' }}>
          {['About', 'Courses', 'Teacher', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="nav-link">{link}</a>
          ))}
        </div>

        {/* CTA */}
        <a href="#contact" className="btn-gold" style={{ padding: '0.55rem 1.4rem', fontSize: '0.75rem' }}>
          Enroll Now
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, var(--emerald-deep) 0%, #0a2018 55%, #122e22 100%)',
      display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      paddingTop: 68,
    }}>
      {/* Geo pattern overlay */}
      <div className="geo-pattern" style={{
        position: 'absolute', inset: 0, opacity: 0.35,
        pointerEvents: 'none',
      }} />

      {/* Large rotating ring – right side */}
      <div style={{
        position: 'absolute', right: -60, top: '50%',
        transform: 'translateY(-50%)',
        opacity: 0.25,
        pointerEvents: 'none',
      }}>
        <GeomRing size={520} />
      </div>

      {/* Small ring – left */}
      <div style={{
        position: 'absolute', left: -30, bottom: 40,
        opacity: 0.15,
        pointerEvents: 'none',
      }}>
        <GeomRing size={240} />
      </div>

      {/* Content */}
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '5rem 2rem 4rem',
        position: 'relative', zIndex: 2,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center',
      }}>
        {/* Left: text */}
        <div>
          {/* Bismillah */}
          <p className="animate-fade-up" style={{
            fontFamily: "'Amiri', serif",
            fontSize: '1.8rem',
            color: '#c9a84c',
            marginBottom: '1.5rem',
            letterSpacing: '0.04em',
            opacity: 0.9,
          }}>
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </p>

          <p className="animate-fade-up-1" style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 700,
            fontSize: '0.72rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#c9a84c',
            marginBottom: '1rem',
          }}>Islamic Education Center</p>

          <h1 className="animate-fade-up-2" style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(3rem, 7vw, 5.5rem)',
            fontWeight: 700,
            lineHeight: 1.05,
            margin: '0 0 1.5rem',
            color: '#fdf8ee',
          }}>
            TIBT<span className="gold-shimmer">AAN</span>
          </h1>

          <p className="animate-fade-up-3" style={{
            fontFamily: "'Amiri', serif",
            fontSize: '1.3rem',
            color: '#c8d8cf',
            lineHeight: 1.75,
            maxWidth: 440,
            marginBottom: '2.5rem',
          }}>
            Deepen your knowledge of Islam from wherever you are.
            Learn Quran, Fiqh, Hadith and more — guided by a dedicated teacher,
            at your own pace.
          </p>

          <div className="animate-fade-up-4" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#courses" className="btn-gold">Explore Courses</a>
            <a href="#contact" className="btn-outline">Contact Teacher</a>
          </div>
        </div>

        {/* Right: decorative card */}
        <div className="animate-float" style={{
          display: 'flex',
          justifyContent: 'center',
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(201,168,76,0.3)',
            borderRadius: 24,
            padding: '3rem 2.5rem',
            backdropFilter: 'blur(8px)',
            maxWidth: 360,
            width: '100%',
            textAlign: 'center',
          }}>
            {/* Large star */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <StarOrnament size={72} color="#c9a84c" />
            </div>

            <p style={{
              fontFamily: "'Amiri', serif",
              fontSize: '1.6rem',
              color: '#e8dfc8',
              lineHeight: 1.7,
              marginBottom: '1.5rem',
            }}>
              "طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ"
            </p>
            <p style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: '0.88rem',
              color: '#c9a84c',
              fontStyle: 'italic',
              marginBottom: '0.5rem',
            }}>
              "Seeking knowledge is an obligation upon every Muslim."
            </p>
            <p style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: '0.78rem',
              color: '#7a9486',
              letterSpacing: '0.08em',
            }}>— Ibn Mājah</p>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div style={{ position: 'absolute', bottom: -1, left: 0, right: 0 }}>
        <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 80 }}>
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--cream)" />
        </svg>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" style={{ background: 'var(--cream)', padding: '7rem 2rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 700, fontSize: '0.72rem',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--emerald-light)', marginBottom: '0.75rem',
          }}>Your Teacher</p>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(2rem,4vw,2.8rem)',
            fontWeight: 600,
            color: 'var(--emerald-deep)',
            margin: '0 0 1rem',
          }}>Ustaaz Shuayib Ahmedin</h2>
          <div className="ornament-divider">
            <StarOrnament size={20} color="#c9a84c" />
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: '4rem',
          alignItems: 'center',
        }}>
          {/* Avatar / decorative */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: 300, height: 300 }}>
              {/* Outer ring */}
              <div style={{
                position: 'absolute', inset: 0,
                borderRadius: '50%',
                border: '2px solid var(--gold)',
                opacity: 0.4,
              }} />
              {/* Inner circle */}
              <div style={{
                position: 'absolute', inset: 16,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--emerald-deep), var(--emerald-mid))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column',
              }}>
                <div style={{
                  fontFamily: "'Amiri', serif",
                  fontSize: '4rem',
                  color: 'var(--gold)',
                  lineHeight: 1,
                  marginBottom: '0.5rem',
                }}>ش</div>
                <p style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: '0.72rem',
                  color: 'var(--cream-dark)',
                  letterSpacing: '0.12em',
                  textAlign: 'center',
                  margin: 0,
                  padding: '0 1rem',
                }}>SHUAYIB AHMEDIN</p>
              </div>
              {/* Geo ticks */}
              {[0,45,90,135,180,225,270,315].map((deg,i) => {
                const rad = (deg * Math.PI) / 180
                const x = 150 + 148 * Math.cos(rad) - 6
                const y = 150 + 148 * Math.sin(rad) - 6
                return (
                  <div key={i} style={{
                    position: 'absolute',
                    left: x, top: y,
                    width: 12, height: 12,
                    borderRadius: 2,
                    background: 'var(--gold)',
                    opacity: 0.5,
                    transform: `rotate(${deg}deg)`,
                  }} />
                )
              })}
            </div>
          </div>

          {/* Bio */}
          <div>
            <p style={{
              fontFamily: "'Amiri', serif",
              fontSize: '1.2rem',
              color: '#2d4a3e',
              lineHeight: 1.85,
              marginBottom: '1.75rem',
            }}>
              Ustaaz Shuayib Ahmedin is a dedicated Islamic scholar and educator based in
              Jimma, Ethiopia. With deep roots in classical Islamic scholarship, he has committed
              his work to making authentic religious knowledge accessible to every Muslim,
              regardless of their location.
            </p>
            <p style={{
              fontFamily: "'Amiri', serif",
              fontSize: '1.2rem',
              color: '#2d4a3e',
              lineHeight: 1.85,
              marginBottom: '2rem',
            }}>
              Through Tibtaan, he offers structured online lessons in Quran recitation, Islamic
              jurisprudence, Hadith sciences, and the Arabic language — delivered with the patience
              and clarity that makes complex knowledge approachable for learners of all levels.
            </p>

            {/* Info chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {['Jimma, Ethiopia', 'Online Teaching', 'Quran & Fiqh', 'Arabic Language'].map(tag => (
                <span key={tag} style={{
                  padding: '0.45rem 1rem',
                  background: 'rgba(15,48,39,0.08)',
                  border: '1px solid rgba(15,48,39,0.15)',
                  borderRadius: 50,
                  fontSize: '0.82rem',
                  fontFamily: "'Lato', sans-serif",
                  color: 'var(--emerald-mid)',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const courses = [
  {
    icon: '📖',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    title: 'Quran Recitation',
    subtitle: "Tajweed & Memorization",
    desc: 'Learn proper Quranic recitation with Tajweed rules, from foundational Makharij to fluent melodious reading and Hifz programs.',
  },
  {
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    title: 'Islamic Fiqh',
    subtitle: 'Jurisprudence',
    desc: 'Understand Islamic law covering worship, daily transactions, family matters, and contemporary issues with sound scholarship.',
  },
  {
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: 'Hadith Sciences',
    subtitle: "Prophet's Traditions",
    desc: 'Study the sayings and practices of the Prophet Muhammad ﷺ with proper chain analysis and understanding of application.',
  },
  {
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 5h12M3 12h8m-8 7h12"/><path d="M17 5l4 4-4 4"/>
      </svg>
    ),
    title: 'Arabic Language',
    subtitle: 'Grammar & Vocabulary',
    desc: 'Build a strong foundation in Classical Arabic to engage with the Quran and Islamic texts in their original language.',
  },
  {
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    title: 'Aqeedah',
    subtitle: 'Islamic Creed',
    desc: 'Establish your faith on firm grounds through the study of Islamic belief, its proofs, and its implications in daily life.',
  },
  {
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Seerah',
    subtitle: "Prophet's Biography",
    desc: 'Journey through the life of Prophet Muhammad ﷺ — his character, struggles, and the timeless lessons they carry for us today.',
  },
]

function Courses() {
  return (
    <section id="courses" style={{
      background: 'linear-gradient(180deg, var(--cream) 0%, #eef5f0 100%)',
      padding: '7rem 2rem',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{
            fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: '0.72rem',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--emerald-light)', marginBottom: '0.75rem',
          }}>What You Will Learn</p>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: 600,
            color: 'var(--emerald-deep)', margin: '0 0 1rem',
          }}>Courses & Curriculum</h2>
          <div className="ornament-divider">
            <StarOrnament size={20} color="#c9a84c" />
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {courses.map((c, i) => (
            <div key={i} className="course-card">
              <div className="icon-ring" style={{ marginBottom: '1.25rem', color: 'var(--emerald-mid)' }}>
                {c.svg}
              </div>
              <p style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: '0.7rem', fontWeight: 700,
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: 'var(--gold)', marginBottom: '0.3rem',
              }}>{c.subtitle}</p>
              <h3 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: '1.15rem', fontWeight: 600,
                color: 'var(--emerald-deep)', margin: '0 0 0.85rem',
              }}>{c.title}</h3>
              <p style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: '0.92rem', color: '#4a6055',
                lineHeight: 1.7, margin: 0,
              }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const features = [
  {
    svg: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    title: 'Learn from Anywhere',
    desc: 'All lessons are online. Whether you are in Jimma, Addis Ababa, or abroad — Tibtaan is always a click away.',
  },
  {
    svg: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    title: 'Flexible Schedule',
    desc: 'Study at your own pace with recorded lessons and live sessions scheduled around your availability.',
  },
  {
    svg: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/></svg>,
    title: 'Direct Teacher Access',
    desc: 'Reach Ustaaz Shuayib directly via WhatsApp for questions, feedback, and personal guidance.',
  },
  {
    svg: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    title: 'Structured Curriculum',
    desc: 'Carefully planned lessons that build your knowledge step by step from fundamentals to advanced topics.',
  },
]

function Features() {
  return (
    <section style={{
      background: 'var(--emerald-deep)',
      padding: '7rem 2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div className="geo-pattern" style={{ position: 'absolute', inset: 0, opacity: 0.15, pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{
            fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: '0.72rem',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--gold)', marginBottom: '0.75rem',
          }}>Why Tibtaan</p>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: 600,
            color: 'var(--cream)', margin: '0 0 0.5rem',
          }}>Learn Online,{' '}
            <span style={{ color: 'var(--gold)' }}>Everywhere Anytime</span>
          </h2>
          <div className="ornament-divider" style={{ '--tw-ring-color': 'var(--gold)' } as React.CSSProperties}>
            <StarOrnament size={20} color="#c9a84c" />
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '1.5rem',
        }}>
          {features.map((f, i) => (
            <div key={i} style={{
              padding: '2rem 1.75rem',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 16,
              background: 'rgba(255,255,255,0.04)',
              transition: 'background 0.3s, border-color 0.3s',
            }}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLDivElement).style.background = 'rgba(201,168,76,0.08)'
                ;(e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,168,76,0.4)'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.04)'
                ;(e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,168,76,0.2)'
              }}
            >
              <div style={{
                width: 52, height: 52,
                borderRadius: '50%',
                border: '1px solid rgba(201,168,76,0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--gold)',
                marginBottom: '1.25rem',
              }}>
                {f.svg}
              </div>
              <h3 style={{
                fontFamily: "'Cinzel', serif",
                fontSize: '1.05rem', fontWeight: 600,
                color: 'var(--cream)', margin: '0 0 0.75rem',
              }}>{f.title}</h3>
              <p style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: '0.9rem', color: '#9ab8ae',
                lineHeight: 1.7, margin: 0,
              }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" style={{
      background: 'linear-gradient(180deg, #eef5f0 0%, var(--cream) 100%)',
      padding: '7rem 2rem',
    }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{
            fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: '0.72rem',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--emerald-light)', marginBottom: '0.75rem',
          }}>Get In Touch</p>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: 600,
            color: 'var(--emerald-deep)', margin: '0 0 1rem',
          }}>Start Your Journey</h2>
          <div className="ornament-divider">
            <StarOrnament size={20} color="#c9a84c" />
          </div>
          <p style={{
            fontFamily: "'Amiri', serif",
            fontSize: '1.15rem', color: '#4a6055',
            maxWidth: 500, margin: '1.5rem auto 0',
            lineHeight: 1.75,
          }}>
            Reach out to Ustaaz Shuayib to enroll, ask questions, or learn more about the available courses.
          </p>
        </div>

        {/* Contact cards */}
        <div style={{ display: 'grid', gap: '1rem', maxWidth: 640, margin: '0 auto' }}>
          {/* Location */}
          <div className="contact-item" style={{
            background: 'white',
            border: '1px solid #e8dfc8',
            borderRadius: 14,
            padding: '1.4rem 1.75rem',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(15,48,39,0.08)',
              border: '1px solid rgba(15,48,39,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, color: 'var(--emerald-mid)',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div>
              <p style={{ margin: '0 0 0.2rem', fontFamily: "'Lato',sans-serif", fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--emerald-light)' }}>Location</p>
              <p style={{ margin: 0, fontFamily: "'Amiri',serif", fontSize: '1.1rem', color: 'var(--ink)' }}>Jimma, Ethiopia</p>
            </div>
          </div>

          {/* Phone / WhatsApp */}
          <div className="contact-item" style={{
            background: 'white',
            border: '1px solid #e8dfc8',
            borderRadius: 14,
            padding: '1.4rem 1.75rem',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(37,211,102,0.1)',
              border: '1px solid rgba(37,211,102,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, color: '#25d366',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
              </svg>
            </div>
            <div>
              <p style={{ margin: '0 0 0.2rem', fontFamily: "'Lato',sans-serif", fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--emerald-light)' }}>Phone & WhatsApp</p>
              <a href="https://wa.me/251975035470" style={{ textDecoration: 'none' }}>
                <p style={{ margin: 0, fontFamily: "'Amiri',serif", fontSize: '1.1rem', color: 'var(--ink)' }}>+251 975 035 470</p>
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="contact-item" style={{
            background: 'white',
            border: '1px solid #e8dfc8',
            borderRadius: 14,
            padding: '1.4rem 1.75rem',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(201,168,76,0.1)',
              border: '1px solid rgba(201,168,76,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, color: 'var(--gold)',
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div>
              <p style={{ margin: '0 0 0.2rem', fontFamily: "'Lato',sans-serif", fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--emerald-light)' }}>Email</p>
              <a href="mailto:Shueeb25@gmail.com" style={{ textDecoration: 'none' }}>
                <p style={{ margin: 0, fontFamily: "'Amiri',serif", fontSize: '1.1rem', color: 'var(--ink)' }}>Shueeb25@gmail.com</p>
              </a>
            </div>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a
            href="https://wa.me/251975035470?text=Assalamu%20Alaikum%2C%20I%20am%20interested%20in%20enrolling%20at%20Tibtaan."
            className="btn-gold"
            style={{ fontSize: '0.9rem', padding: '1rem 2.8rem' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
            </svg>
            Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{
      background: 'var(--emerald-deep)',
      color: 'var(--cream-dark)',
      padding: '4rem 2rem 2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div className="geo-pattern" style={{ position: 'absolute', inset: 0, opacity: 0.1, pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr 1fr',
          gap: '3rem',
          marginBottom: '3rem',
          flexWrap: 'wrap',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <StarOrnament size={24} />
              <span style={{
                fontFamily: "'Cinzel',serif", fontWeight: 700, fontSize: '1.2rem',
                color: 'var(--cream)', letterSpacing: '0.06em',
              }}>TIBTAAN</span>
            </div>
            <p style={{
              fontFamily: "'Amiri',serif", fontSize: '1.05rem',
              color: '#7a9486', lineHeight: 1.75, maxWidth: 280,
            }}>
              Islamic education online — accessible to every Muslim, everywhere, at any time.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{
              fontFamily: "'Cinzel',serif", fontSize: '0.8rem',
              color: 'var(--gold)', letterSpacing: '0.14em', textTransform: 'uppercase',
              margin: '0 0 1.2rem',
            }}>Navigate</h4>
            {['About', 'Courses', 'Teacher', 'Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{
                display: 'block', marginBottom: '0.65rem',
                fontFamily: "'Lato',sans-serif", fontSize: '0.88rem',
                color: '#9ab8ae', textDecoration: 'none',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-light)')}
                onMouseLeave={e => (e.currentTarget.style.color = '#9ab8ae')}
              >{l}</a>
            ))}
          </div>

          {/* Contact brief */}
          <div>
            <h4 style={{
              fontFamily: "'Cinzel',serif", fontSize: '0.8rem',
              color: 'var(--gold)', letterSpacing: '0.14em', textTransform: 'uppercase',
              margin: '0 0 1.2rem',
            }}>Contact</h4>
            <p style={{ fontFamily: "'Lato',sans-serif", fontSize: '0.88rem', color: '#9ab8ae', marginBottom: '0.5rem' }}>Jimma, Ethiopia</p>
            <a href="https://wa.me/251975035470" style={{ display: 'block', fontFamily: "'Lato',sans-serif", fontSize: '0.88rem', color: '#9ab8ae', textDecoration: 'none', marginBottom: '0.5rem' }}>+251 975 035 470</a>
            <a href="mailto:Shueeb25@gmail.com" style={{ display: 'block', fontFamily: "'Lato',sans-serif", fontSize: '0.88rem', color: '#9ab8ae', textDecoration: 'none' }}>Shueeb25@gmail.com</a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(201,168,76,0.15)',
          paddingTop: '1.5rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '0.5rem',
        }}>
          <p style={{ margin: 0, fontFamily: "'Lato',sans-serif", fontSize: '0.78rem', color: '#4a6055' }}>
            © {new Date().getFullYear()} Tibtaan — Islamic Education Online
          </p>
          <p style={{ margin: 0, fontFamily: "'Amiri',serif", fontSize: '0.95rem', color: 'rgba(201,168,76,0.5)' }}>
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ──────────────────────────────────────────────
   Page
────────────────────────────────────────────── */
function TibtaanHome() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <Features />
      <Contact />
      <Footer />
    </>
  )
}
