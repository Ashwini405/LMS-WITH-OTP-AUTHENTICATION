import React from 'react'

export default function LessonView({ course, lesson, onBackToCourse, onNextLesson }) {
  return (
    <section className="page">
      <button type="button" className="btn alt small" onClick={onBackToCourse}>
        ← Back to course
      </button>
      <h2>{lesson.title}</h2>
      <p className="muted">
        {course.title} • Trainer: {course.trainer}
      </p>
      <div className="video-placeholder">
        <div className="video-inner">Video</div>
      </div>
      <div className="card">
        <h3>Description</h3>
        <p>{lesson.content}</p>
        <div className="row">
          <button type="button" className="btn">
            Mark as completed
          </button>
          <button type="button" className="btn alt" onClick={onNextLesson}>
            Next lesson
          </button>
        </div>
      </div>
    </section>
  )
}
