import react, { useContext, useState } from 'react';
import { BASE_URL } from '../constants/api';
import { login, signup } from './api/authApi';
import { UserInfoContext } from './context/UserInfoContext';
import './LoginWindow.css';

const ModeSelect = Object.freeze({LOGIN: "Login", SIGNUP: "Signup"});
const LoginBlock = () => {
  const submitBtnHandler = (event) => {
    event.preventDefault();

    const data = new FormData(event.target);
    login(data.get('email'), data.get('password'))
    .then(respData => {
      console.log("[LoginWindow] : ", respData);
    })
  }
  return (
    <>
      <h2>LOGIN</h2>
      <form onSubmit={submitBtnHandler}>
        <input type="text" name="email"placeholder="Email" />
        <input type="password" name="password" placeholder="Password" />

        <button type="submit">Login</button>
      </form>
    </>
  )
}

const SignupBlock = () => {
  const submitBtnHandler = (event) => {
    event.preventDefault();
    const data = new FormData(event.target);

    signup(data.get('username'),
      data.get('email'),
      data.get('password'),
      data.get('usertag')
    ).then(respData => {
      console.log("[SignupWindow] : ", respData);
    })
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
  const userContextClient = useContext(UserInfoContext);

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
