import react from 'react'
import './Navbar.css'

const Navbar = ({showLogin, setShowLogin}) => {
  const handleAccountBtnClick = () => {
    console.log("Account Button Clicked")
  }
  const onAuthBtnClick = () => {
    setShowLogin(true);
    console.log("Auth Button Clicked")
  }

  return (
    <nav className="navbar">
      <button type="button" className="menu-button">Menu</button>
      <span>BLOG APP</span>
      <input type="text" placeholder="Search..." className="search-input" />
      <div className="links">
        <a href="/home">Home</a>
        <a href="/create">New Blog</a>
      </div>
      <button type="button" className="auth-btn" onClick={onAuthBtnClick}>Login/Singup</button>
      <button type="button" className="AccountBtn" onClick= {handleAccountBtnClick}>Account</button>
    </nav>
  )
}

export default Navbar
