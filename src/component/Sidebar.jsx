import react from 'react'
import './Sidebar.css'

const Sidebar = () => {
    return (
        <div className="sidebar">
            <h3>Categories</h3>
            <ul>
                <li><a href="/category/technology">Technology</a></li>
                <li><a href="/category/lifestyle">Lifestyle</a></li>
                <li><a href="/category/travel">Travel</a></li>
                <li><a href="/category/food">Food</a></li>
            </ul>
        </div>
    )
}

export default Sidebar