import { Link } from 'react-router-dom'

function AuthLayout({
  audience,
  eyebrow,
  title,
  description,
  sideTitle,
  sideDescription,
  alternateText,
  alternateLink,
  alternatePath,
  children,
}) {
  const isPartner = audience === 'partner'

  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link className="brand" to="/user/login" aria-label="Zomato home">
          <span className="brand-mark" aria-hidden="true">z</span>
          <span>zomato</span>
        </Link>
        <span className="header-note">
          {isPartner ? 'Zomato for Business' : 'Made for your cravings'}
        </span>
      </header>

      <section className="auth-layout" aria-labelledby="auth-title">
        <div className="auth-aside">
          <span className="aside-label">
            {isPartner ? 'FOR FOOD PARTNERS' : 'A WORLD OF FLAVOUR'}
          </span>
          <h1>{sideTitle}</h1>
          <p>{sideDescription}</p>
          <div className="aside-decoration" aria-hidden="true">
            <span className="decoration-orbit orbit-one" />
            <span className="decoration-orbit orbit-two" />
            <span className="decoration-dot" />
            <span className="decoration-word">{isPartner ? 'serve' : 'savour'}</span>
          </div>
        </div>

        <div className="auth-card">
          <span className="auth-eyebrow">{eyebrow}</span>
          <h2 id="auth-title">{title}</h2>
          <p className="auth-description">{description}</p>
          {children}

          <p className="auth-alternate">
            {alternateText}{' '}
            <Link to={alternatePath}>{alternateLink}</Link>
          </p>

          <div className="role-switch">
            <span>{isPartner ? 'Ordering for yourself?' : 'Own a restaurant?'}</span>
            <Link to={isPartner ? '/user/login' : '/food-partner/login'}>
              {isPartner ? 'Go to user sign in' : 'Explore partner sign in'}
            </Link>
          </div>
        </div>
      </section>

      <footer className="auth-footer">
        <span>© 2025 Zomato</span>
        <span>Good food, good mood.</span>
      </footer>
    </main>
  )
}

export default AuthLayout
