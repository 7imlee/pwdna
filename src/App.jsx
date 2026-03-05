import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Login from './pages/Login'
import TestFlow from './pages/TestFlow'
import ResultDashboard from './pages/ResultDashboard'
import YearCompare from './pages/YearCompare'
import Admin from './pages/Admin'
import Analysis from './pages/Analysis'
import './index.css'

function App() {
  const [userData, setUserData] = useState(null)
  const [testResults, setTestResults] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [language, setLanguage] = useState('en')

  // Load language preference from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem('dna_language')
    if (savedLang) {
      setLanguage(savedLang)
    }
  }, [])

  // Save language preference
  useEffect(() => {
    localStorage.setItem('dna_language', language)
  }, [language])

  return (
    <Router>
      <div className="app">
        <Navbar
          isAuthenticated={isAuthenticated}
          setIsAuthenticated={setIsAuthenticated}
          language={language}
          setLanguage={setLanguage}
        />
        <Routes>
          <Route
            path="/"
            element={<Landing language={language} />}
          />
          <Route
            path="/test-start"
            element={
              <Login
                setUserData={setUserData}
                language={language}
                setLanguage={setLanguage}
              />
            }
          />
          <Route
            path="/test"
            element={
              userData ? (
                <TestFlow
                  userData={userData}
                  setTestResults={setTestResults}
                  language={language}
                />
              ) : (
                <Navigate to="/test-start" replace />
              )
            }
          />
          <Route
            path="/results"
            element={
              <ResultDashboard
                userData={userData}
                testResults={testResults}
                language={language}
              />
            }
          />
          <Route
            path="/compare"
            element={<YearCompare userData={userData} language={language} />}
          />
          <Route
            path="/analysis"
            element={
              <Analysis
                userData={userData}
                testResults={testResults}
                language={language}
              />
            }
          />
          <Route
            path="/admin"
            element={
              isAuthenticated ? (
                <Admin language={language} />
              ) : (
                <AdminLogin
                  setIsAuthenticated={setIsAuthenticated}
                  language={language}
                />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  )
}

// Simple admin login component
function AdminLogin({ setIsAuthenticated, language }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const t = {
    en: {
      title: "Admin Login",
      placeholder: "Enter admin password",
      submit: "Login",
      error: "Invalid password"
    },
    cn: {
      title: "管理员登录",
      placeholder: "输入管理员密码",
      submit: "登录",
      error: "密码错误"
    }
  }

  const lang = t[language] || t.en

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password === 'pgroup2024') { // Default password
      setIsAuthenticated(true)
    } else {
      setError(lang.error)
    }
  }

  return (
    <div className="page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ padding: 'var(--space-2xl)', maxWidth: '400px', width: '100%' }}>
        <h2 style={{ marginBottom: 'var(--space-xl)', textAlign: 'center' }}>{lang.title}</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="password"
              className="input-field"
              placeholder={lang.placeholder}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p style={{ color: 'var(--accent-danger)', marginBottom: 'var(--space-md)', textAlign: 'center' }}>{error}</p>}
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            {lang.submit}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
