import React from 'react'

export default function Dashboard({ user }) {
  return (
    <section className="page">
      <h2>Welcome back, {user.name || 'Student'}!</h2>
      <div className="grid">
        <div className="card">
          <h3>Overview</h3>
          <p>
            This is a simple LMS portal 
          </p>
        </div>
        <div className="card">
          <h3>Progress</h3>
          <p>Overall progress</p>
          <div className="progress">
            <div className="progress-bar" style={{ width: '35%' }} />
          </div>
          <small>35% completed</small>
        </div>
      </div>
    </section>
  )
}
