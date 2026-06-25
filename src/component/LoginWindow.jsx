import react, { useContext, useState } from 'react';
import { BASE_URL } from '../constants/api';
import { login, signup } from './api/authApi';
import { AuthContext } from './context/AuthContext';
import './LoginWindow.css';

const ModeSelect = Object.freeze({LOGIN: "Login", SIGNUP: "Signup"});
const LoginBlock = () => {
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const authData = useContext(AuthContext);

  const submitBtnHandler = (event) => {
    event.preventDefault();
    console.log("Login subit butn clicked");
    if(isLoading) return;

    const data = new FormData(event.target);
    setLoading(true);
    setError("");
    login(data.get('email'), data.get('password'))
      .then(responseData => {
        console.log("[LoginWindow] : response: ", responseData);
        authData.setUser(responseData.user);
      }).catch(error => {
        console.log(error);
      }).finally(() => {
        setLoading(false);
      })
  }
  return (
    <>
      <h2>LOGIN</h2>
      <form onSubmit={submitBtnHandler}>
        <input type="text" name="email"placeholder="Email" />
        <input type="password" name="password" placeholder="Password" />

        <button type="submit" >{isLoading? <>...</> : <>Login</>}</button>
      </form>
    </>
  )
}

const SignupBlock = () => {
  const [isLoading, setLoading] = useState(false);

  const submitBtnHandler = (event) => {
    event.preventDefault();
    const data = new FormData(event.target);

    try {
      setLoading(true);
      signup(data.get('username'),
        data.get('email'),
        data.get('password'),
        data.get('usertag')
      ).then(respData => {
          console.log("[SignupWindow] : ", respData);
      })
    } catch (error) {
      
    } finally {
      setLoading(false);
    }
  }
  return (
  <>
    <h2>SIGNUP</h2>
    <form onSubmit={submitBtnHandler}>
      <input type="text" name="username" placeholder="Username" />
      <input type="text" name="email" placeholder="Email" />
      <input type="password" name="password" placeholder="Password" />
      <input type="text" name="usertag" placeholder="Usertag" />

      <button type="submit">Signup</button>
    </form>
  </>
  )
}

const LoginWindow = ({ onClose }) => {

  const [mode, setMode] = useState(ModeSelect.LOGIN);
  const [error, setError] = react.useState('');
  const authData = useContext(AuthContext);

  const onLoginBtnClick = () => {
    setMode(ModeSelect.LOGIN);
  }

  const onSignupBtnClick = () => {
    setMode(ModeSelect.SIGNUP);
  }

  return (
    <>
      {/* Dark blurred background */}
      <button type="button" className="login-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} aria-label="Close login dialog"></button>


      {/* Modal */}
      <div className="login-window" role="dialog" aria-modal="true">
        <div className="login-window__mode-select">
          <button type="button" onClick={onLoginBtnClick}>Login</button>
          <button type="button" onClick={onSignupBtnClick}>Signup</button>
        </div>

        {/*
        <button type="button" className="close-btn" onClick={onClose}>
          ✕
        </button>
        */}
        {mode === ModeSelect.LOGIN && <LoginBlock />}
        {mode === ModeSelect.SIGNUP && <SignupBlock />}
        <span>{error}</span>
      </div>
    </>
  )
}

export default LoginWindow
