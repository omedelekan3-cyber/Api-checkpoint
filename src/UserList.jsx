import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'

function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function UserList() {
  const [listOfUsers, setListOfUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedUserId, setExpandedUserId] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    axios
      .get(USERS_URL, { signal: controller.signal })
      .then(({ data }) => {
        setListOfUsers(data)
      })
      .catch((requestError) => {
        if (!axios.isCancel(requestError)) {
          setError('We couldn’t load the directory. Please try again in a moment.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  const filteredUsers = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    if (!normalizedSearch) return listOfUsers

    return listOfUsers.filter((user) =>
      user.name.toLowerCase().includes(normalizedSearch),
    )
  }, [listOfUsers, searchTerm])

  if (loading) {
    return (
      <section className="directory" aria-live="polite">
        <div className="status-card">
          <span className="loading-spinner" aria-hidden="true" />
          <p>Loading users...</p>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="directory" aria-live="polite">
        <div className="status-card error-card" role="alert">
          <span className="status-icon" aria-hidden="true">!</span>
          <h2>Something went wrong</h2>
          <p>{error}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="directory" aria-label="User directory">
      <div className="directory-toolbar">
        <div>
          <p className="section-kicker">MEET THE TEAM</p>
          <h2>People <span className="user-count">{listOfUsers.length}</span></h2>
        </div>
        <label className="search-field">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <span className="sr-only">Search users by name</span>
          <input
            type="search"
            aria-label="Search users by name"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          {searchTerm && (
            <button
              className="clear-search"
              type="button"
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </label>
      </div>

      {filteredUsers.length > 0 ? (
        <div className="user-grid">
          {filteredUsers.map((user, index) => {
            const isExpanded = expandedUserId === user.id
            const detailsId = `user-details-${user.id}`

            return (
              <article
                className={`user-card${isExpanded ? ' is-expanded' : ''}`}
                key={user.id}
                style={{ '--card-index': index }}
              >
                <button
                  className="user-card-toggle"
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={detailsId}
                  onClick={() =>
                    setExpandedUserId(isExpanded ? null : user.id)
                  }
                >
                  <span className={`avatar avatar-${(user.id - 1) % 5 + 1}`}>
                    {getInitials(user.name)}
                  </span>
                  <span className="user-heading">
                    <span className="user-name">{user.name}</span>
                    <span className="user-company">{user.company.name}</span>
                  </span>
                  <span className="expand-icon" aria-hidden="true">
                    {isExpanded ? '−' : '+'}
                  </span>
                </button>

                <a className="user-email" href={`mailto:${user.email}`}>
                  <span aria-hidden="true">↗</span>
                  {user.email}
                </a>

                {isExpanded && (
                  <div className="user-details" id={detailsId}>
                    <div className="detail-row">
                      <span className="detail-label">ADDRESS</span>
                      <span>
                        {user.address.suite}, {user.address.street}
                        <br />
                        {user.address.city}, {user.address.zipcode}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">PHONE</span>
                      <a href={`tel:${user.phone}`}>{user.phone}</a>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">WEBSITE</span>
                      <a
                        href={`https://${user.website}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {user.website}
                      </a>
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      ) : (
        <div className="status-card empty-card">
          <span className="status-icon" aria-hidden="true">?</span>
          <h2>No people found</h2>
          <p>Try another name or clear your search.</p>
          <button className="reset-search" type="button" onClick={() => setSearchTerm('')}>
            Clear search
          </button>
        </div>
      )}
      <p className="directory-footnote">
        Showing {filteredUsers.length} of {listOfUsers.length} people
      </p>
    </section>
  )
}

export default UserList
