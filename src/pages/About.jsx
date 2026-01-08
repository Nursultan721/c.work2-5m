import Aboutimg from '../images/pic.png'

export default function About() {
 return (
  <section className="about">
    <div className="container">
      <div className="about-hero">
        <div>
          <p className="about-text">
            Наше приложение помогает организовать задачи, следить за прогрессом и
            достигать целей каждый день — легко, удобно и без лишнего хаоса.
          </p>

          <button className="about-btn">
            перейти к задачам
          </button>
        </div>

        <div className="about-image">
          <img src={Aboutimg} alt="О приложении" />
        </div>
      </div>

      <div className="about-values">
        <h2 className="about-title">Наши ценности</h2>

        <p className="about-subtitle">
          Коротко и ясно о том, что делает наше приложение удобным, полезным и
          незаменимым для вашего ежедневного планирования.
        </p>

        <div className="values-grid">
          {[
            {
              num: '01.',
              title: 'Просто и эффективно',
              text: 'Наше приложение объединяет удобство и мощный функционал: создавайте задачи, устанавливайте напоминания и управляйте своим временем.',
            },
            {
              num: '02.',
              title: 'Умный трекинг',
              text: 'Система отслеживания помогает видеть прогресс, контролировать привычки и структурировать день в одном месте.',
            },
            {
              num: '03.',
              title: 'Современный дизайн',
              text: 'Интерфейс, который идеально смотрится и работает на любом устройстве — понятно, аккуратно и приятно для глаз.',
            },
            {
              num: '04.',
              title: 'Персональные настройки',
              text: 'Гибкие категории, напоминания и приоритеты — настройте приложение так, как удобно именно вам.',
            },
          ].map((item, i) => (
            <div key={i} className="value-card">
              <div className="value-num">{item.num}</div>
              <h3 className="value-title">{item.title}</h3>
              <p className="value-text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

}