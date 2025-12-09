import React, { useState } from 'react'
import Header from './components/Header.jsx'
import AuthPage from './components/AuthPage.jsx'
import Dashboard from './components/Dashboard.jsx'
import CourseList from './components/CourseList.jsx'
import LessonView from './components/LessonView.jsx'
import { courses } from './data/courses.js'

export default function App() {
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('auth')
  const [currentCourseId, setCurrentCourseId] = useState(null)
  const [currentLessonId, setCurrentLessonId] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
    setPage('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    setPage('auth')
    setCurrentCourseId(null)
    setCurrentLessonId(null)
  }

  const openCourse = (courseId) => {
    if (!courseId) {
      setCurrentCourseId(null)
      setPage('courses')
      return
    }
    setCurrentCourseId(courseId)
    setCurrentLessonId(null)
    setPage('course')
  }

  const openLesson = (lessonId) => {
    setCurrentLessonId(lessonId)
    setPage('lesson')
  }

  const currentCourse = courses.find((c) => c.id === currentCourseId) || null
  const currentLesson =
    currentCourse && currentCourse.lessons
      ? currentCourse.lessons.find((l) => l.id === currentLessonId) || null
      : null

  const handleNextLesson = () => {
    if (!currentCourse || !currentLesson) return
    const idx = currentCourse.lessons.findIndex((l) => l.id === currentLesson.id)
    if (idx >= 0 && idx < currentCourse.lessons.length - 1) {
      const next = currentCourse.lessons[idx + 1]
      setCurrentLessonId(next.id)
    } else {
      window.alert('No more lessons in this course.')
    }
  }

  let content = null

  if (!user && page !== 'auth') {
    content = <AuthPage onLogin={handleLogin} />
  } else {
    if (page === 'auth') {
      content = <AuthPage onLogin={handleLogin} />
    } else if (page === 'dashboard') {
      content = <Dashboard user={user} />
    } else if (page === 'courses') {
      content = <CourseList courses={courses} onOpenCourse={openCourse} />
    } else if (page === 'course' && currentCourse) {
      content = (
        <CourseList
          courses={[currentCourse]}
          onOpenCourse={openCourse}
          onOpenLesson={openLesson}
          single
        />
      )
    } else if (page === 'lesson' && currentCourse && currentLesson) {
      content = (
        <LessonView
          course={currentCourse}
          lesson={currentLesson}
          onBackToCourse={() => setPage('course')}
          onNextLesson={handleNextLesson}
        />
      )
    } else {
      content = <Dashboard user={user} />
    }
  }

  return (
    <div className="app-shell">
      <Header user={user} onNav={setPage} onLogout={handleLogout} />
      <main className="main">{content}</main>
    </div>
  )
}
