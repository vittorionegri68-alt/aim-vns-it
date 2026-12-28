// DigitalSuite.jsx: AI'm by VNS IT
// Blocco di richiamo al catalogo /digital-suite

const prodotti = [
  { nome: 'Site Generator', stato: 'Beta su invito', beta: true,
    desc: 'Rispondi alle domande sulla tua attività e scarichi il sito completo, pronto da pubblicare.' },
  { nome: 'Landing page per Instagram', stato: 'Presto disponibile', beta: false,
    desc: 'La pagina dietro al link in bio, costruita per raccogliere contatti e prenotazioni.' },
  { nome: 'Analisi di visibilità AI', stato: 'Presto disponibile', beta: false,
    desc: 'Il report che dice se ChatGPT, Perplexity e Gemini trovano la tua attività, e cosa manca.' },
  { nome: 'Restauro fotografico VNS', stato: 'Presto disponibile', beta: false,
    desc: 'Recupero di fotografie analogiche rovinate con lo standard di una stampa d\u2019epoca.' },
]

export default function DigitalSuite() {
  return (
    <section
      id="digital-suite"
      style={{
        background: '#080808',
        padding: 'clamp(64px,8vw,120px) 0',
        borderTop: '1px solid #141414',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 clamp(24px,4vw,64px)' }}>

        <p style={{
          fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: '11px',
          letterSpacing: '0.22em', textTransform: 'uppercase', color: '#A0782A',
          marginBottom: '20px',
        }}>Digital Suite</p>

        <h2 style={{
          fontFamily: "'Oswald', sans-serif", fontWeight: 700,
          fontSize: 'clamp(30px,4.6vw,52px)', lineHeight: 1.08,
          textTransform: 'uppercase', color: '#ffffff', marginBottom: '20px',
          maxWidth: '760px',
        }}>Gli strumenti che usiamo, ora anche per te</h2>

        <p style={{
          fontFamily: "'Inter', sans-serif", fontSize: 'clamp(15px,1.7vw,18px)',
          lineHeight: 1.6, color: '#9E9E9E', maxWidth: '680px', marginBottom: '48px',
        }}>
          Quattro prodotti nati dallo stesso lavoro: rendere un&rsquo;attività leggibile a chi la cerca,
          persone e assistenti AI compresi. Uno è già provabile su invito, gli altri arrivano a breve.
        </p>

        <div style={{
          display: 'grid', gap: '20px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          marginBottom: '48px',
        }}>
          {prodotti.map(p => (
            <div key={p.nome} style={{
              border: '1px solid #1C1C1C', background: '#0C0C0C', padding: '26px 22px',
            }}>
              <span style={{
                display: 'inline-block',
                fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: '9px',
                letterSpacing: '0.16em', textTransform: 'uppercase',
                padding: '4px 9px', marginBottom: '16px',
                color: p.beta ? '#080808' : '#777',
                background: p.beta ? '#A0782A' : 'transparent',
                border: p.beta ? '1px solid #A0782A' : '1px solid #262626',
              }}>{p.stato}</span>
              <h3 style={{
                fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: '20px',
                textTransform: 'uppercase', color: '#ffffff', marginBottom: '10px',
              }}>{p.nome}</h3>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: '14px', lineHeight: 1.6,
                color: '#8E8E8E',
              }}>{p.desc}</p>
            </div>
          ))}
        </div>

        <a href="/digital-suite" style={{
          display: 'inline-block',
          fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: '11px',
          letterSpacing: '0.14em', textTransform: 'uppercase',
          color: '#080808', background: '#A0782A',
          padding: '15px 30px', textDecoration: 'none', transition: 'opacity 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >Apri la Digital Suite</a>

      </div>
    </section>
  )
}
