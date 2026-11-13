import React from 'react'
import { Link } from 'react-router-dom'
import './Login.css'

function Login() {
   function handleForgotPassword() {
      window.location.href =  "https://accounts.google.com/AccountChooser",
    "_blank";
  }
  return (
    <>
    <div className='main-container'>
        <form className='login-form' style={{"display":"flex","justifyContent":"center","alignItems":"center","flexDirection":"column","padding":"48px"}}>
 <input
            type="email"
            placeholder="Email or mobile number"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <button type="submit">Sign In</button>

          <div className="or">OR</div>

          <button type="button" className="code-btn">
            Use a sign-in code
          </button>

          <Link onClick={handleForgotPassword} target="_blank" className="forgot">
            Forgot password?
          </Link>
</form>
    </div>
    </>
  )
}

export default Login