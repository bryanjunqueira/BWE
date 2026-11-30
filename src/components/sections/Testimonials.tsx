import { Star, ExternalLink } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import styles from './Testimonials.module.css'

const GOOGLE_REVIEW_URL = 'https://g.page/r/CV08JALYw9EmEBM/review'

// Avaliações reais do Perfil da Empresa no Google (texto mantido como o cliente escreveu)
const TESTIMONIALS = [
  {
    id: 1,
    name: 'Cristiane Oliveira da Silva Santos',
    role: 'Avaliação no Google',
    text: 'Que isso Brazeolll, se tivesse mais estrelas no Google eu daria. Super recomendo, serviço de excelência. Ótimo atendimento, agilidade no serviço. Funcionário Gabriel está de parabéns. Arrumou o motor do meu portão, ainda deixou ele com uma peça que eu nem sabia pra amortecer o fechamento do portão. E ainda me deixou com 3 controles. Demais esse menino.',
    rating: 5,
    avatar: null,
  },
  {
    id: 2,
    name: 'Raizys Sistemas',
    role: 'Avaliação no Google',
    text: 'Melhor empresa de monitoramento. Somos clientes a mais de 5 anos e sempre muito bem atendidos.',
    rating: 5,
    avatar: null,
  },
  {
    id: 3,
    name: 'Laylla Hancock',
    role: 'Avaliação no Google',
    text: 'Câmera instalada por indicação! Excelente prestação do serviço.',
    rating: 5,
    avatar: null,
  },
  {
    id: 4,
    name: 'Adilson Silva',
    role: 'Avaliação no Google',
    text: 'Empresa top! Super recomendo.',
    rating: 5,
    avatar: null,
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className={styles.stars} aria-label={`Avaliação: ${count} de 5 estrelas`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill="currentColor" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="depoimentos" className={`section ${styles.section}`}>
      <div className="container">

        <AnimatedSection className={styles.header}>
          <span className="section-label">Quem confia na BWE</span>
          <div className="accent-line" />
          <h2 className={styles.heading}>
            O que dizem<br />nossos clientes
          </h2>
          <p className={styles.subheading}>
            Avaliações reais de quem escolheu a BWE Monitoramento para proteger
            seu patrimônio, direto do nosso perfil no Google.
          </p>
        </AnimatedSection>

        <div className={styles.grid}>
          {TESTIMONIALS.map((t, i) => (
            <AnimatedSection key={t.id} className={styles.card} delay={i * 100}>
              <StarRating count={t.rating} />
              <blockquote className={styles.quote}>
                <p className={styles.quoteText}>{t.text}</p>
              </blockquote>
              <div className={styles.author}>
                <div className={styles.avatar} aria-hidden="true">
                  {t.avatar
                    ? <img src={t.avatar} alt={t.name} />
                    : <span>{t.name.charAt(0)}</span>
                  }
                </div>
                <div>
                  <p className={styles.authorName}>{t.name}</p>
                  <p className={styles.authorRole}>{t.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className={styles.footer} delay={200}>
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost-blue"
            id="testimonials-google-review"
          >
            Avalie a BWE no Google
            <ExternalLink size={16} />
          </a>
        </AnimatedSection>

      </div>
    </section>
  )
}
