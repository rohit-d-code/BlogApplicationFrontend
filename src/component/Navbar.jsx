import react from 'react'
import './Navbar.css'

const Navbar = () => {
    const handleAccountBtnClick = () => {
        console.log("Account Button Clicked")




    }

    return (
        <nav className="navbar">
            <button className="menu-button">Menu</button>
            <span>BLOG APP</span>
            <input type="text" placeholder="Search..." className="search-input" />
            <div className="links">
                <a href="/home">Home</a>
                <a href="/create">New Blog</a>
            </div>
            <button className="AccountBtn" onClick= {handleAccountBtnClick}>Account</button>
        </nav>
    )
}

export default Navbar
