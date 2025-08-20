import React, { signState } from 'react';
import './Login.css';
import logo from '../../assets/logo.png';

export const Login = () => {
  const [signState, setSignState] = React.useState('Sign In');
  return (
    <div className="login-container">

      <form className="login-form">
        <img src={logo} alt="Logo" className="login-logo" />
        <h2>{signState}</h2>
        {signState === 'Sign In' ? <></> :
          <input type="text" placeholder="Name" />
        }
        <input type="text" placeholder="Email or Username" />
        <input type="password" placeholder="Password" />

        <button type="submit" className="login-btn">
                  {signState === 'Sign In' ? "Sign IN": "Sign Up"}
          </button>

        <div className="remember-forgot">
          <label>
            <input type="checkbox" id="remember-me" /> Remember me
          </label>
          <a href="#" className="forgot-link">Forgot Password?</a>
        </div>

        <div className="sign-up">
          {signState === 'Sign In' ?
          <p>
            <span>Don't have an account? </span>
            <a href="#" onClick={()=>{setSignState('Sign Up')}}>Sign Up Now</a>
          </p>: <></> }

          {signState === 'Sign In' ? <></> :
            <p><span>Already have an account? </span>
              <a href="#" onClick={()=>{setSignState('Sign In')}}>Sign In Now</a>
            </p>
          }
        </div>
      </form>
    </div>
  );
};

