import React from 'react'

export default function Header({ user, onNav, onLogout }) {
  return (
    <header className="header">
      <div className="brand">LMS Portal</div>
      <nav className="nav">
        {user && (
          <>
            <button type="button" className="nav-btn" onClick={() => onNav('dashboard')}>
              Dashboard
            </button>
            <button type="button" className="nav-btn" onClick={() => onNav('courses')}>
              Courses
            </button>
          </>
        )}
      </nav>
      <div className="user-area">
        {user ? (
          <>
            <span className="user-name">Hi, {user.name}</span>
            <button type="button" className="btn small" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <span className="user-name">Guest</span>
        )}
      </div>
    </header>
  )
}
