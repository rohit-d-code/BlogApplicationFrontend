import react, { useContext } from 'react';
import { BASE_URL } from '../constants/api';
import { login } from './api/authApi';
import { UserInfoContext } from './context/UserInfoContext';
import './LoginWindow.css';

const LoginWindow = ({ onClose }) => {


  const [error, setError] = react.useState('');
  const userContextClient = useContext(UserInfoContext);
  const [isVisible , setIsVisible] = react.useState(false);

  const submitBtnHandler = (event) => {
    event.preventDefault();

    const data = new FormData(event.target);

    
    const email = data.get('email');
    const password = data.get('password');
    console.log("login button clicked");
    console.log("Input: ", email, typeof email, password, typeof password);
    console.log("target" , event.target);

    login(email, password)
    .then(respData => {
      console.log("[LoginWindow] : ", userData);
    })
  }

  return (
    <>
    {/* Dark blurred background */}
      {/*<div className="login-overlay" onClick={() => {}}></div>
        */}

    {/* Modal */}
    <div className="login-window">
    <button type="button" className="close-btn" onClick={() => {}}>
    ✕
    </button>

    <h2>Welcome Back</h2>

    <form onSubmit={submitBtnHandler}>
    <input type="text" name="email"placeholder="Email" />
    <input type="password" name="password" placeholder="Password" />

    <button type="submit">Login</button>
    </form>
    <span>{error}</span>
    </div>
    </>
  )
}

export default LoginWindow
