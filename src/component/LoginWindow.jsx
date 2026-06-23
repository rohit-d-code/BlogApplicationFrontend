import react from 'react';
import './LoginWindow.css';
import { BASE_URL } from '../constants/api';
import axios from 'axios';
import { login } from './api/authApi';

const LoginWindow = ({ onClose }) => {


  const [error, setError] = react.useState('');

  const submitBtnHandler = (event) => {
    event.preventDefault();

    const email = event.target[0].value;
    const password = event.target[1].value;
    console.log("login button clicked");

    login(email, password)
      .then(response => {
        setError('');
      });
  }

  return (
    <>
    {/* Dark blurred background */}
    <div className="login-overlay" onClick={onClose}></div>

    {/* Modal */}
    <div className="login-window">
    <button className="close-btn" onClick={onClose}>
    ✕
    </button>

    <h2>Welcome Back</h2>

    <form onSubmit={submitBtnHandler}>
    <input type="text" placeholder="Email" />
    <input type="password" placeholder="Password" />

    <button type="submit">Login</button>
    </form>
    <span>{error}</span>
    </div>
    </>
  )
}

export default LoginWindow
