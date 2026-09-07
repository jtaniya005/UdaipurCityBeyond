import { useEffect, useState } from 'react'
import './Admin.css'

export default function Admin({ onClose }) {
  const [token, setToken] = useState(localStorage.getItem('admin_token') || '')
  const [adminUser, setAdminUser] = useState(null)
  
  // Auth Form State
  const [loginEmail, setLoginEmail] = useState('admin@udaipurcitybeyond.com')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Active Navigation Tab: 'inbox' | 'stays' | 'experiences' | 'dining' | 'media' | 'journal'
  const [activeTab, setActiveTab] = useState('inbox')

  // Data States
  const [inquiries, setInquiries] = useState([])
  const [inboxFilter, setInboxFilter] = useState('all')
  const [stays, setStays] = useState([])
  const [experiences, setExperiences] = useState([])
  const [dining, setDining] = useState([])
  const [gallery, setGallery] = useState([])
  const [journal, setJournal] = useState([])
  const [images, setImages] = useState([])

  // Modal / Form States
  const [activeModal, setActiveModal] = useState(null) // null | 'add_stay' | 'edit_stay' | 'add_exp' | 'edit_exp' | 'add_dining' | 'add_journal'
  const [formData, setFormData] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [uploading, setUploading] = useState(false)

  // Helper fetch with auth
  const authFetch = async (url, options = {}) => {
    const headers = {
      ...(options.headers || {}),
      Authorization: `Bearer ${token}`,
    }
    const res = await fetch(url, { ...options, headers })
    if (res.status === 401) {
      handleLogout()
      throw new Error('Session expired')
    }
    return res
  }

  // Load Admin User & Data on Mount / Token change
  useEffect(() => {
    if (!token) return
    authFetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => setAdminUser(data))
      .catch(() => handleLogout())

    loadAllData()
  }, [token])

  const loadAllData = () => {
    if (!token) return
    // Inbox
    authFetch('/api/admin/bookings')
      .then((res) => res.json())
      .then((data) => setInquiries(Array.isArray(data) ? data : []))

    // Stays
    authFetch('/api/admin/stays')
      .then((res) => res.json())
      .then((data) => setStays(Array.isArray(data) ? data : []))

    // Experiences
    authFetch('/api/admin/experiences')
      .then((res) => res.json())
      .then((data) => setExperiences(Array.isArray(data) ? data : []))

    // Dining
    authFetch('/api/admin/dining')
      .then((res) => res.json())
      .then((data) => setDining(Array.isArray(data) ? data : []))

    // Gallery
    authFetch('/api/admin/gallery')
      .then((res) => res.json())
      .then((data) => setGallery(Array.isArray(data) ? data : []))

    // Journal
    authFetch('/api/admin/journal')
      .then((res) => res.json())
      .then((data) => setJournal(Array.isArray(data) ? data : []))

    // Media
    authFetch('/api/admin/images')
      .then((res) => res.json())
      .then((data) => setImages(Array.isArray(data) ? data : []))
  }

  // Auth Submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    setLoginError('')
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Login failed')
      localStorage.setItem('admin_token', data.access_token)
      setToken(data.access_token)
      setAdminUser({ email: data.email, full_name: data.full_name })
    } catch (err) {
      setLoginError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    setToken('')
    setAdminUser(null)
  }

  // Status Change for Inquiries
  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      const res = await authFetch(`/api/admin/bookings/${bookingId}/status?status=${newStatus}`, {
        method: 'PATCH',
      })
      if (res.ok) {
        const updated = await res.json()
        setInquiries((prev) => prev.map((item) => (item.id === bookingId ? updated : item)))
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleDeleteInquiry = async (bookingId) => {
    if (!window.confirm('Delete this inquiry?')) return
    try {
      const res = await authFetch(`/api/admin/bookings/${bookingId}`, { method: 'DELETE' })
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item.id !== bookingId))
      }
    } catch (err) {
      console.error(err)
    }
  }

  // Image Upload
  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    const bodyData = new FormData()
    bodyData.append('file', file)

    try {
      const res = await authFetch('/api/admin/images/upload', {
        method: 'POST',
        body: bodyData,
      })
      if (res.ok) {
        const imgData = await res.json()
        setImages((prev) => [imgData, ...prev])
      }
    } catch (err) {
      alert('Upload failed: ' + err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleDeleteImage = async (imageId) => {
    if (!window.confirm('Delete this uploaded image?')) return
    try {
      const res = await authFetch(`/api/admin/images/${imageId}`, { method: 'DELETE' })
      if (res.ok) {
        setImages((prev) => prev.filter((img) => img.id !== imageId))
      }
    } catch (err) {
      console.error(err)
    }
  }

  // Stays CRUD Handlers
  const handleSaveStay = async (e) => {
    e.preventDefault()
    const method = editingId ? 'PUT' : 'POST'
    const url = editingId ? `/api/admin/stays/${editingId}` : '/api/admin/stays'
    try {
      const res = await authFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        loadAllData()
        setActiveModal(null)
      }
    } catch (err) {
      alert(err.message)
    }
  }

  const handleDeleteStay = async (stayId) => {
    if (!window.confirm('Delete signature stay?')) return
    try {
      const res = await authFetch(`/api/admin/stays/${stayId}`, { method: 'DELETE' })
      if (res.ok) {
        setStays((prev) => prev.filter((s) => s.id !== stayId))
      }
    } catch (err) {
      console.error(err)
    }
  }

  // Experiences CRUD Handlers
  const handleSaveExperience = async (e) => {
    e.preventDefault()
    const method = editingId ? 'PUT' : 'POST'
    const url = editingId ? `/api/admin/experiences/${editingId}` : '/api/admin/experiences'
    try {
      const res = await authFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        loadAllData()
        setActiveModal(null)
      }
    } catch (err) {
      alert(err.message)
    }
  }

  const handleDeleteExperience = async (expId) => {
    if (!window.confirm('Delete experience item?')) return
    try {
      const res = await authFetch(`/api/admin/experiences/${expId}`, { method: 'DELETE' })
      if (res.ok) {
        setExperiences((prev) => prev.filter((e) => e.id !== expId))
      }
    } catch (err) {
      console.error(err)
    }
  }

  // Dining CRUD Handlers
  const handleSaveDining = async (e) => {
    e.preventDefault()
    try {
      const res = await authFetch('/api/admin/dining', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        loadAllData()
        setActiveModal(null)
      }
    } catch (err) {
      alert(err.message)
    }
  }

  const handleDeleteDining = async (diningId) => {
    if (!window.confirm('Delete dining venue?')) return
    try {
      const res = await authFetch(`/api/admin/dining/${diningId}`, { method: 'DELETE' })
      if (res.ok) {
        setDining((prev) => prev.filter((d) => d.id !== diningId))
      }
    } catch (err) {
      console.error(err)
    }
  }

  // Journal CRUD
  const handleSaveJournal = async (e) => {
    e.preventDefault()
    try {
      const res = await authFetch('/api/admin/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        loadAllData()
        setActiveModal(null)
      }
    } catch (err) {
      alert(err.message)
    }
  }

  const handleDeleteJournal = async (storyId) => {
    if (!window.confirm('Delete journal story?')) return
    try {
      const res = await authFetch(`/api/admin/journal/${storyId}`, { method: 'DELETE' })
      if (res.ok) {
        setJournal((prev) => prev.filter((j) => j.id !== storyId))
      }
    } catch (err) {
      console.error(err)
    }
  }

  // Filtered Inquiries
  const filteredInquiries = inquiries.filter((item) => {
    if (inboxFilter === 'all') return true
    return item.status === inboxFilter
  })

  const newCount = inquiries.filter((i) => i.status === 'pending' || i.status === 'new').length

  // =========================================================================
  // RENDER LOGIN IF UNAUTHENTICATED
  // =========================================================================
  if (!token) {
    return (
      <div className="admin-login">
        <div className="admin-login__bg" />
        <div className="admin-login__card glass-panel-dark">
          <div className="admin-login__arch-logo">
            <span>U</span>
          </div>
          <h1 className="admin-login__title">Udaipur City Beyond</h1>
          <p className="admin-login__sub">Beyond the Ordinary, Beyond Udaipur.</p>

          {loginError && <div className="admin-error-banner">{loginError}</div>}

          <form onSubmit={handleLoginSubmit}>
            <div className="admin-form-group">
              <label>Admin Email</label>
              <input
                type="email"
                className="admin-input"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>
            <div className="admin-form-group">
              <label>Password</label>
              <input
                type="password"
                className="admin-input"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>

            <button type="submit" className="admin-btn" style={{ width: '100%', marginTop: '10px' }} disabled={isSubmitting}>
              {isSubmitting ? 'Authenticating…' : 'Enter Portal'}
            </button>
          </form>

          <button
            onClick={onClose}
            className="admin-btn admin-btn--outline"
            style={{ marginTop: '16px', width: '100%', borderColor: 'transparent' }}
          >
            ← Return to Website
          </button>
        </div>
      </div>
    )
  }

  // =========================================================================
  // RENDER DASHBOARD
  // =========================================================================
  return (
    <div className="admin-page">
      {/* Header */}
      <header className="admin-header">
        <div className="container admin-header__inner">
          <div className="admin-brand">
            <div className="admin-brand__arch">U</div>
            <div>
              <h1 className="admin-brand__title">Udaipur City Beyond</h1>
              <span className="admin-brand__tag">Admin Management Portal</span>
            </div>
          </div>

          <div className="admin-header__user">
            <span className="admin-user-pill">👑 {adminUser?.email || 'Admin User'}</span>
            <button onClick={handleLogout} className="admin-btn admin-btn--outline admin-btn--sm">
              Sign Out
            </button>
            <button onClick={onClose} className="admin-btn admin-btn--sm">
              Back to Site ↗
            </button>
          </div>
        </div>
      </header>

      {/* Main Tabs Container */}
      <div className="container">
        <nav className="admin-tabs">
          <button
            className={`admin-tab ${activeTab === 'inbox' ? 'active' : ''}`}
            onClick={() => setActiveTab('inbox')}
          >
            📥 Requests Inbox {newCount > 0 && <span className="admin-badge">{newCount} New</span>}
          </button>
          <button
            className={`admin-tab ${activeTab === 'stays' ? 'active' : ''}`}
            onClick={() => setActiveTab('stays')}
          >
            🏰 Signature Stays ({stays.length})
          </button>
          <button
            className={`admin-tab ${activeTab === 'experiences' ? 'active' : ''}`}
            onClick={() => setActiveTab('experiences')}
          >
            ✨ Highlights & Packages ({experiences.length})
          </button>
          <button
            className={`admin-tab ${activeTab === 'dining' ? 'active' : ''}`}
            onClick={() => setActiveTab('dining')}
          >
            🍽️ Dining Experiences ({dining.length})
          </button>
          <button
            className={`admin-tab ${activeTab === 'media' ? 'active' : ''}`}
            onClick={() => setActiveTab('media')}
          >
            🖼️ Media Manager ({images.length})
          </button>
          <button
            className={`admin-tab ${activeTab === 'journal' ? 'active' : ''}`}
            onClick={() => setActiveTab('journal')}
          >
            📖 Journal Stories ({journal.length})
          </button>
        </nav>

        {/* TAB 1: INBOX */}
        {activeTab === 'inbox' && (
          <section className="admin-section">
            <div className="admin-section__head">
              <h2 className="admin-section__title">Customer Inquiries & Booking Requests</h2>
            </div>

            <div className="admin-inbox-filters">
              {['all', 'new', 'pending', 'contacted', 'closed'].map((filter) => (
                <button
                  key={filter}
                  className={`admin-filter-chip ${inboxFilter === filter ? 'active' : ''}`}
                  onClick={() => setInboxFilter(filter)}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </button>
              ))}
            </div>

            <div className="admin-table-wrap glass-panel-dark">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Submitted</th>
                    <th>Customer Name</th>
                    <th>Email & Contact</th>
                    <th>Travel Dates</th>
                    <th>Details & Message</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInquiries.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', opacity: 0.6, padding: '30px' }}>
                        No inquiries found under this filter.
                      </td>
                    </tr>
                  ) : (
                    filteredInquiries.map((item) => (
                      <tr key={item.id}>
                        <td style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                          {item.created_at ? new Date(item.created_at).toLocaleDateString() : 'Recent'}
                        </td>
                        <td>
                          <strong>{item.name}</strong>
                          <div style={{ fontSize: '0.78rem', color: 'var(--palace-gold-soft)' }}>
                            Source: {item.source}
                          </div>
                        </td>
                        <td>
                          <a href={`mailto:${item.email}`} style={{ color: 'var(--palace-gold)' }}>
                            {item.email}
                          </a>
                          {item.phone && <div style={{ fontSize: '0.8rem' }}>{item.phone}</div>}
                        </td>
                        <td>{item.travel_dates || item.dates || 'Flex'}</td>
                        <td style={{ maxWidth: '280px', lineHeight: 1.4 }}>
                          {item.message || <em style={{ opacity: 0.5 }}>No message provided</em>}
                        </td>
                        <td>
                          <span
                            className={`status-badge status-badge--${
                              item.status === 'new' || item.status === 'pending'
                                ? 'new'
                                : item.status === 'contacted'
                                ? 'contacted'
                                : 'closed'
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td>
                          <select
                            className="admin-input"
                            style={{ padding: '4px 8px', fontSize: '0.8rem', width: 'auto' }}
                            value={item.status}
                            onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          >
                            <option value="new">Mark New</option>
                            <option value="pending">Mark Pending</option>
                            <option value="contacted">Mark Contacted</option>
                            <option value="closed">Mark Closed</option>
                          </select>

                          <button
                            onClick={() => handleDeleteInquiry(item.id)}
                            className="admin-btn admin-btn--danger admin-btn--sm"
                            style={{ marginLeft: '8px' }}
                          >
                            ✕
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 2: STAYS */}
        {activeTab === 'stays' && (
          <section className="admin-section">
            <div className="admin-section__head">
              <h2 className="admin-section__title">Manage Signature Stays</h2>
              <button
                onClick={() => {
                  setEditingId(null)
                  setFormData({ title: '', desc: '', price: '', img: '', display_order: 1 })
                  setActiveModal('add_stay')
                }}
                className="admin-btn"
              >
                + Add Signature Stay
              </button>
            </div>

            <div className="admin-grid">
              {stays.map((stay) => (
                <div key={stay.id} className="admin-card glass-panel-dark">
                  <div className="arch-frame admin-card__arch">
                    <img src={stay.img} alt={stay.title} />
                  </div>
                  <div>
                    <h3 className="admin-card__title">{stay.title}</h3>
                    <p className="admin-card__meta">{stay.price || 'Contact for price'}</p>
                    <p className="admin-card__desc">{stay.desc}</p>
                  </div>
                  <div className="admin-card__actions">
                    <button
                      onClick={() => {
                        setEditingId(stay.id)
                        setFormData(stay)
                        setActiveModal('add_stay')
                      }}
                      className="admin-btn admin-btn--outline admin-btn--sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteStay(stay.id)}
                      className="admin-btn admin-btn--danger admin-btn--sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: HIGHLIGHTS & PACKAGES */}
        {activeTab === 'experiences' && (
          <section className="admin-section">
            <div className="admin-section__head">
              <h2 className="admin-section__title">Manage Curated Experiences & Packages</h2>
              <button
                onClick={() => {
                  setEditingId(null)
                  setFormData({
                    title: '',
                    category: 'Landmarks',
                    tagline: '',
                    location: 'Udaipur',
                    price_starting: '',
                    description: '',
                    image_url: '',
                    is_featured: true,
                  })
                  setActiveModal('add_exp')
                }}
                className="admin-btn"
              >
                + Add Experience Package
              </button>
            </div>

            <div className="admin-grid">
              {experiences.map((exp) => (
                <div key={exp.id} className="admin-card glass-panel-dark">
                  <div className="arch-frame admin-card__arch">
                    <img src={exp.image_url || '/images/image-09ed3040.jpg'} alt={exp.title} />
                  </div>
                  <div>
                    <span className="eyebrow eyebrow--light">{exp.category}</span>
                    <h3 className="admin-card__title">{exp.title}</h3>
                    <p className="admin-card__meta">{exp.price_starting}</p>
                    <p className="admin-card__desc">{exp.description || exp.tagline}</p>
                  </div>
                  <div className="admin-card__actions">
                    <button
                      onClick={() => {
                        setEditingId(exp.id)
                        setFormData(exp)
                        setActiveModal('add_exp')
                      }}
                      className="admin-btn admin-btn--outline admin-btn--sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteExperience(exp.id)}
                      className="admin-btn admin-btn--danger admin-btn--sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 4: DINING */}
        {activeTab === 'dining' && (
          <section className="admin-section">
            <div className="admin-section__head">
              <h2 className="admin-section__title">Manage Dining Experiences</h2>
              <button
                onClick={() => {
                  setFormData({ category: 'Lakeside', title: '', desc: '', img: '', display_order: 1 })
                  setActiveModal('add_dining')
                }}
                className="admin-btn"
              >
                + Add Dining Venue
              </button>
            </div>

            <div className="admin-grid">
              {dining.map((item) => (
                <div key={item.id} className="admin-card glass-panel-dark">
                  {item.img && (
                    <div className="arch-frame admin-card__arch">
                      <img src={item.img} alt={item.title} />
                    </div>
                  )}
                  <div>
                    <span className="eyebrow eyebrow--light">{item.category}</span>
                    <h3 className="admin-card__title">{item.title}</h3>
                    <p className="admin-card__desc">{item.desc}</p>
                  </div>
                  <div className="admin-card__actions">
                    <button
                      onClick={() => handleDeleteDining(item.id)}
                      className="admin-btn admin-btn--danger admin-btn--sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 5: MEDIA MANAGER */}
        {activeTab === 'media' && (
          <section className="admin-section">
            <div className="admin-section__head">
              <h2 className="admin-section__title">Image & Media Asset Manager</h2>
              <label className="admin-btn" style={{ cursor: 'pointer' }}>
                {uploading ? 'Uploading Image…' : ' Upload New Image'}
                <input type="file" accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
              </label>
            </div>

            <div className="admin-media-grid">
              {images.map((img) => (
                <div key={img.id} className="admin-media-card glass-panel-dark">
                  <div className="arch-frame admin-media-card__arch">
                    <img src={img.url} alt={img.original_name} />
                  </div>
                  <div className="admin-media-card__filename">{img.original_name}</div>
                  <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(img.url)
                        alert('Image URL copied to clipboard: ' + img.url)
                      }}
                      className="admin-btn admin-btn--outline admin-btn--sm"
                    >
                      Copy URL
                    </button>
                    <button
                      onClick={() => handleDeleteImage(img.id)}
                      className="admin-btn admin-btn--danger admin-btn--sm"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 6: JOURNAL */}
        {activeTab === 'journal' && (
          <section className="admin-section">
            <div className="admin-section__head">
              <h2 className="admin-section__title">Manage Journal Stories</h2>
              <button
                onClick={() => {
                  setFormData({ tag: 'Heritage', title: '', img: '', content: '', is_published: true })
                  setActiveModal('add_journal')
                }}
                className="admin-btn"
              >
                + Add Story
              </button>
            </div>

            <div className="admin-grid">
              {journal.map((story) => (
                <div key={story.id} className="admin-card glass-panel-dark">
                  <div className="arch-frame admin-card__arch">
                    <img src={story.img} alt={story.title} />
                  </div>
                  <div>
                    <span className="eyebrow eyebrow--light">{story.tag}</span>
                    <h3 className="admin-card__title">{story.title}</h3>
                    <p className="admin-card__desc">{story.content}</p>
                  </div>
                  <div className="admin-card__actions">
                    <button
                      onClick={() => handleDeleteJournal(story.id)}
                      className="admin-btn admin-btn--danger admin-btn--sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ========================================================================= */}
      {/* MODALS */}
      {/* ========================================================================= */}

      {/* ADD/EDIT STAY MODAL */}
      {activeModal === 'add_stay' && (
        <div className="admin-modal-overlay">
          <div className="admin-modal glass-panel-dark">
            <h3 className="admin-modal__title">{editingId ? 'Edit Signature Stay' : 'Add Signature Stay'}</h3>
            <form onSubmit={handleSaveStay}>
              <div className="admin-form-group">
                <label>Stay Title</label>
                <input
                  className="admin-input"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  placeholder="e.g. The Lake-Facing Haveli Suite"
                />
              </div>
              <div className="admin-form-group">
                <label>Pricing String</label>
                <input
                  className="admin-input"
                  value={formData.price || ''}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="e.g. From ₹32,000 / night"
                />
              </div>
              <div className="admin-form-group">
                <label>Image URL</label>
                <input
                  className="admin-input"
                  value={formData.img || ''}
                  onChange={(e) => setFormData({ ...formData, img: e.target.value })}
                  required
                  placeholder="/images/image-e7f9a4e3.jpg or /uploads/..."
                />
              </div>
              <div className="admin-form-group">
                <label>Description</label>
                <textarea
                  className="admin-input"
                  rows={3}
                  value={formData.desc || ''}
                  onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button type="button" onClick={() => setActiveModal(null)} className="admin-btn admin-btn--outline">
                  Cancel
                </button>
                <button type="submit" className="admin-btn">
                  Save Stay
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD/EDIT EXPERIENCE MODAL */}
      {activeModal === 'add_exp' && (
        <div className="admin-modal-overlay">
          <div className="admin-modal glass-panel-dark">
            <h3 className="admin-modal__title">{editingId ? 'Edit Experience' : 'Add Experience Package'}</h3>
            <form onSubmit={handleSaveExperience}>
              <div className="admin-form-group">
                <label>Title</label>
                <input
                  className="admin-input"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Pillar / Category</label>
                <select
                  className="admin-input"
                  value={formData.category || 'Landmarks'}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                >
                  <option value="Landmarks">Iconic Landmarks</option>
                  <option value="Culture">Vibrant Culture</option>
                  <option value="Stays">Luxury Stays</option>
                  <option value="Boat Rides">Sunset Boat Rides</option>
                  <option value="Local Gems">Local Gems</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Starting Price</label>
                <input
                  className="admin-input"
                  value={formData.price_starting || ''}
                  onChange={(e) => setFormData({ ...formData, price_starting: e.target.value })}
                />
              </div>
              <div className="admin-form-group">
                <label>Image URL</label>
                <input
                  className="admin-input"
                  value={formData.image_url || ''}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                />
              </div>
              <div className="admin-form-group">
                <label>Description</label>
                <textarea
                  className="admin-input"
                  rows={3}
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button type="button" onClick={() => setActiveModal(null)} className="admin-btn admin-btn--outline">
                  Cancel
                </button>
                <button type="submit" className="admin-btn">
                  Save Experience
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD DINING MODAL */}
      {activeModal === 'add_dining' && (
        <div className="admin-modal-overlay">
          <div className="admin-modal glass-panel-dark">
            <h3 className="admin-modal__title">Add Dining Venue</h3>
            <form onSubmit={handleSaveDining}>
              <div className="admin-form-group">
                <label>Category</label>
                <select
                  className="admin-input"
                  value={formData.category || 'Lakeside'}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="Lakeside">Lakeside</option>
                  <option value="Rooftop">Rooftop</option>
                  <option value="Home Kitchen">Home Kitchen</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Venue Title</label>
                <input
                  className="admin-input"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Description</label>
                <textarea
                  className="admin-input"
                  rows={3}
                  value={formData.desc || ''}
                  onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button type="button" onClick={() => setActiveModal(null)} className="admin-btn admin-btn--outline">
                  Cancel
                </button>
                <button type="submit" className="admin-btn">
                  Save Dining
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD JOURNAL MODAL */}
      {activeModal === 'add_journal' && (
        <div className="admin-modal-overlay">
          <div className="admin-modal glass-panel-dark">
            <h3 className="admin-modal__title">Add Journal Article</h3>
            <form onSubmit={handleSaveJournal}>
              <div className="admin-form-group">
                <label>Tag / Category</label>
                <input
                  className="admin-input"
                  value={formData.tag || ''}
                  onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Title</label>
                <input
                  className="admin-input"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Cover Image URL</label>
                <input
                  className="admin-input"
                  value={formData.img || ''}
                  onChange={(e) => setFormData({ ...formData, img: e.target.value })}
                  required
                />
              </div>
              <div className="admin-form-group">
                <label>Excerpt / Content</label>
                <textarea
                  className="admin-input"
                  rows={3}
                  value={formData.content || ''}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button type="button" onClick={() => setActiveModal(null)} className="admin-btn admin-btn--outline">
                  Cancel
                </button>
                <button type="submit" className="admin-btn">
                  Save Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
