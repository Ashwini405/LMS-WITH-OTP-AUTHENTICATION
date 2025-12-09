import React from 'react'

export default function CourseList({ courses, onOpenCourse, onOpenLesson, single = false }) {
  if (!courses || courses.length === 0) {
    return (
      <section className="page">
        <h2>No courses available</h2>
      </section>
    )
  }

  const course = single ? courses[0] : null

  if (single && course) {
    return (
      <section className="page">
        <button type="button" className="btn alt small" onClick={() => onOpenCourse(null)}>
          ← Back to all courses
        </button>
        <h2>{course.title}</h2>
        <p className="muted">
          {course.level} • {course.duration} • Trainer: {course.trainer}
        </p>
        <p>{course.description}</p>
        <h3>Lessons</h3>
        <ul className="list">
          {course.lessons.map((lesson) => (
            <li key={lesson.id} className="list-item">
              <span>{lesson.title}</span>
              <button type="button" className="btn small" onClick={() => onOpenLesson(lesson.id)}>
                Open lesson
              </button>
            </li>
          ))}
        </ul>
      </section>
    )
  }

  return (
    <section className="page">
      <h2>All Courses</h2>
      <div className="grid">
        {courses.map((c) => (
          <article key={c.id} className="card">
            <h3>{c.title}</h3>
            <p className="muted">
              {c.level} • {c.duration}
            </p>
            <p>{c.description}</p>
            <button type="button" className="btn" onClick={() => onOpenCourse(c.id)}>
              View details
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
