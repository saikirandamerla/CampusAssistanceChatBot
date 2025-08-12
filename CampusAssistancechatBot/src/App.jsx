import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LoginPage from './page/userlogin.jsx'
import UserDashboard from './page/userPage.jsx'
import supabase from './supabase/supabase.js'

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    supabase.auth.getSession().then(({ data }) => {
      if (!isMounted) return
      setIsAuthenticated(Boolean(data?.session))
      setIsLoading(false)
    })

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(Boolean(session))
    })

    return () => {
      isMounted = false
      authListener?.subscription?.unsubscribe?.()
    }
  }, [])

  if (isLoading) return null

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <UserDashboard /> : <LoginPage />} />
      <Route path="/home" element={<UserDashboard />} />
    </Routes>
  )
}

export default App
