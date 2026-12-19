import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import './profile.css'



function Profile() {
  const { id } = useParams()
  const [partner, setPartner] = useState()
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
      .then((response) => {
        setPartner(response.data.foodpartner)
        setFoods(response.data.foodpartner?.foodItems || [])
      })
      .catch(() => setError('Could not load partner'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <main className="partner-profile">Loading…</main>
  if (!partner) return <main className="partner-profile">{error || 'Partner not found'}</main>

  const initials = (partner.storename || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <main className="partner-profile">
      <header className="profile-header">
        <Link className="profile-brand" to="/" aria-label="Zomato home">
          <span>zomato</span><b>.</b>
        </Link>
        <Link className="profile-create" to="/create-food">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>Create</span>
        </Link>
      </header>

      <section className="profile-summary" aria-label="Partner details">
        <div className="profile-avatar" aria-label={`${partner.storename} profile photo`}>
          {initials || 'F'}
        </div>

        <div className="profile-details">
          <div className="profile-name-row">
            <h1>{partner.contactname}</h1>
            <span className="verified-mark" title="Verified partner" aria-label="Verified partner">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m7.5 12 3 3 6-6" />
              </svg>
            </span>
          </div>

          <p className="profile-address">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {partner.address || 'Address unavailable'}
          </p>

          <div className="profile-stats">
            <div>
              <strong>{foods.length}</strong>
              <span>Meals</span>
            </div>
            <div>
              <strong>{Math.max(foods.length * 12, 0)}</strong>
              <span>Customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="profile-menu">
        <div className="menu-heading">
          <h2>Our menu</h2>
          <span>{foods.length} {foods.length === 1 ? 'item' : 'items'}</span>
        </div>

        {loading ? (
          <div className="profile-loading" role="status">Loading menu…</div>
        ) : error ? (
          <div className="profile-empty">
            <strong>Menu unavailable</strong>
            <p>{error}</p>
          </div>
        ) : foods.length === 0 ? (
          <div className="profile-empty">
            <strong>No dishes yet</strong>
            <p>Add your first food reel to start serving.</p>
            <Link to="/create-food">Create a food reel</Link>
          </div>
        ) : (
          <div className="food-grid">
            {foods.map((food) => (
              <article className="food-card" key={food._id}>
                {food.video ? (
                  <video
                    src={food.video}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={`${food.name} reel`}
                  />
                ) : (
                  <div className="food-card-placeholder" />
                )}
                <div className="food-card-shade" />
                <svg className="play-mark" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 7 8 5-8 5V7Z" />
                </svg>
                <div className="food-card-info">
                  <h3>{food.name}</h3>
                  {food.price != null && <span>₹{food.price}</span>}
                </div>
              </article>
            ))}
          </div>
        )}
      </section> */}
    </main>
  )
}

export default Profile