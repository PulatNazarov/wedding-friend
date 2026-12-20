import styles from './Section.module.css'

export function Section({ id, kicker, title, children, className = '', narrow = false }) {
  return (
    <section id={id} className={`${styles.section} ${className}`}>
      <div className={`container ${narrow ? 'container--narrow' : ''}`}>
        {(kicker || title) && (
          <header className={styles.header}>
            {kicker && <span className="kicker">{kicker}</span>}
            {title && <h2 className={`heading ${styles.title}`}>{title}</h2>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
