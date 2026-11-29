
import { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Menu,
  X,
  ArrowRight,
  Laptop,
  Globe,
  Award,
  Users,
  CheckCircle
} from 'lucide-react';

const formations = [
  {
    title: 'Informatique et numérique',
    category: 'TECHNOLOGIE',
    description: 'Développez vos compétences numériques et informatiques.',
    icon: Laptop,
    color: 'blue'
  },
  {
    title: 'Entrepreneuriat',
    category: 'BUSINESS',
    description: 'Apprenez à créer et développer votre activité.',
    icon: Globe,
    color: 'purple'
  },
  {
    title: 'Développement personnel',
    category: 'COMPÉTENCES',
    description: 'Développez vos capacités et votre organisation.',
    icon: Award,
    color: 'orange'
  }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">

      <header className="navbar">
        <a href="#" className="brand">
          <GraduationCap />
          ACADEMIAX<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#accueil" onClick={() => setMenuOpen(false)}>
            Accueil
          </a>
          <a href="#formations" onClick={() => setMenuOpen(false)}>
            Formations
          </a>
          <a href="#apropos" onClick={() => setMenuOpen(false)}>
            À propos
          </a>
          <a href="#connexion" onClick={() => setMenuOpen(false)}>
            Connexion
          </a>
          <a href="#inscription" className="nav-button">
            S'inscrire
          </a>
        </nav>
      </header>

      <main>

        <section className="hero" id="accueil">
          <div className="hero-content">
            <span className="eyebrow">
              VOTRE AVENIR COMMENCE ICI
            </span>

            <h1>
              Apprenez aujourd'hui,
              <span> réussissez demain.</span>
            </h1>

            <p>
              Découvrez des formations accessibles à tous.
              Développez vos compétences et construisez
              votre avenir avec ACADEMIAX.
            </p>

            <div className="hero-actions">
              <a href="#formations" className="primary-button">
                Découvrir les formations
                <ArrowRight size={18} />
              </a>

              <a href="#apropos" className="secondary-button">
                En savoir plus
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>100%</strong>
                <small>En ligne</small>
              </div>
              <div>
                <strong>24/7</strong>
                <small>Accessible</small>
              </div>
              <div>
                <strong>À votre rythme</strong>
                <small>Apprentissage</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="learning-card">
              <div className="learning-icon">
                <GraduationCap size={45} />
              </div>
              <span className="card-tag">
                APPRENEZ AUTREMENT
              </span>
              <h3>
                Votre réussite commence par une formation.
              </h3>
              <div className="learning-line"></div>
              <div className="learning-bottom">
                <BookOpen />
                <span>Explorez nos formations</span>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits" id="apropos">
          <div>
            <BookOpen />
            <strong>Formations pratiques</strong>
            <span>Apprenez des compétences utiles.</span>
          </div>

          <div>
            <Users />
            <strong>Accessible à tous</strong>
            <span>Apprenez où que vous soyez.</span>
          </div>

          <div>
            <CheckCircle />
            <strong>À votre rythme</strong>
            <span>Progressez selon vos disponibilités.</span>
          </div>
        </section>

        <section className="courses-section" id="formations">
          <div className="section-heading">
            <span className="eyebrow">
              APPRENEZ ET PROGRESSEZ
            </span>
            <h2>Explorez nos formations</h2>
            <p>
              Choisissez votre domaine et commencez votre parcours.
            </p>
          </div>

          <div className="course-grid">
            {formations.map((formation) => {
              const Icon = formation.icon;

              return (
                <article
                  className="course-card"
                  key={formation.title}
                >
                  <div className={`course-icon ${formation.color}`}>
                    <Icon size={30} />
                  </div>

                  <span className="course-category">
                    {formation.category}
                  </span>

                  <h3>{formation.title}</h3>
                  <p>{formation.description}</p>

                  <div className="course-footer">
                    <span>Formation en ligne</span>
                    <a href="#connexion">
                      <ArrowRight />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="cta" id="inscription">
          <GraduationCap size={45} />
          <h2>Prêt à développer tes compétences ?</h2>
          <p>
            Rejoins ACADEMIAX et commence ton parcours
            d'apprentissage.
          </p>
          <a href="#connexion" className="primary-button">
            Créer mon compte
            <ArrowRight size={18} />
          </a>
        </section>

        <section className="contact-section" id="connexion">
          <h2>Bienvenue sur ACADEMIAX</h2>
          <p>
            Les espaces de connexion et d'inscription
            seront activés dans la prochaine étape.
          </p>
        </section>

      </main>

      <footer>
        <a href="#" className="brand footer-brand">
          ACADEMIAX<span>.</span>
        </a>
        <p>© {new Date().getFullYear()} ACADEMIAX. Tous droits réservés.</p>
        <span>Apprenez aujourd'hui, réussissez demain.</span>
      </footer>

    </div>
  );
}
