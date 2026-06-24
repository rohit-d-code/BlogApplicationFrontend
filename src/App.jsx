import { useState } from 'react'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import './App.css'
import BlogWindow from './component/BlogWindow'
import { UserInfoContext } from './component/context/UserInfoContext'
import LoginWindow from './component/LoginWindow'
import Navbar from './component/Navbar'
import DashBoard from './component/pages/DashBoard'
import HomePage from './component/pages/HomePage'
import Sidebar from './component/Sidebar'

// Authentication context
function App() {

  const [showLogin, setShowLogin] = useState(false)

  return (
    <UserInfoContext.Provider value={null}>
      <Router>
        <Navbar showLogin={showLogin} setShowLogin={setShowLogin}/>
        <main className="content-container">
          <div className="content-grid">
            <Sidebar />
            <div>
              <Routes>
                <Route path="/home" element={<HomePage />} />
                <Route path="/blog/:blogId" element={<BlogWindow />} />
                <Route path="/dashboard" element={<DashBoard />} />
              </Routes>
            </div>
          </div>
          {showLogin && (
            <LoginWindow onClose={() => setShowLogin(false)} />
          )}
        </main>
        <footer className="page-footer">This is the end of the page</footer>
      </Router>
    </ UserInfoContext.Provider>
  )
}

export default App
