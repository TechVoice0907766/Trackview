import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import './Login.css';

function Login(){
  return(
    <div className="login-section">
      <div className="login-container-outer">
        <div className="login-container-inner">
          <div className="card">
            <div className="card-content">
              <div className="card-image">
                <img src="#" alt="logo" />
                <div className="login-text">
                  <Eye size={50} className="logo-eye"/>
                  <h2>Trackview</h2>
                  <p>Welcome back,please log in</p>

                  <div className="input-content">
                  <div className="login-input">
                    <Mail size={18} className="input-icon"/>
                    <input type="text" name="Email Adress " placeholder="Email Adress" />
                    <EyeOff size={18} className="input icon"/>
                  </div>

                  <div className="login-input">
                    <Lock size={18} className="input-icon"/>
                    <input type="text" name="Email Adress " placeholder="Email Adress" />
                    <EyeOff size={18} className="input icon"/>
                  </div>

                  <button type="submit" className="btn">
                    Login
                  </button>

                  <button className="Reset-btn">Reset Fields</button>
                  </div>


                </div>
              </div>
            </div>
          </div>
          <div className="signup-link">
            <p>Don't have an account?</p>
          </div>
        </div>
      </div>

    </div>

  )
}
export default Login();