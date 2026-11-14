import React from 'react';
import "../auth.form.css";
import {useNavigate, Link} from "react-router"
import {useAuth} from "../hooks/useAuth.js";
import {useState} from "react";

const Login = () => {
  const {loading, handleLogin}= useAuth();
  const navigate= useNavigate();
  const [email, setEmail]= useState("");
  const [password, setpassword]= useState("");
  const [error, setError]= useState("");

  const handleSubmit= async(e)=>{
    e.preventDefault();
    setError("");
    const result = await handleLogin({email,password});
    if(result.success){
      navigate("/");
    }else{
      setError(result.message);
    }
  }

  if(loading){
    return <main className="auth-page">Loading....</main>
  }
  return (
    <main className="auth-page">
      <section className="auth-intro">
        <div className="brand"><span className="brand-mark">H</span> HireReady</div>
        <div className="intro-copy">
          <h2>Prepare better.<br />Apply with confidence.</h2>
          <p>Build a personalised interview preparation plan and create<br />an ATS-friendly resume tailored to your next role.</p>
        </div>
      </section>

      <section className="form-container">
        <h1>Welcome back.</h1>
        <form onSubmit={handleSubmit}> 
          {error && <p className="auth-error" role="alert">{error}</p>}

          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input onChange={(e)=>{setEmail(e.target.value);}}
            type="email" id="email" name="email" placeholder="you@example.com" />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input onChange={(e)=>{setpassword(e.target.value);}} 
            type="password" id="password" name="password" placeholder="Enter your password" />
          </div>

          <button type="submit" className="button primary-button">
            Login
          </button>
        </form>
        <p className="auth-switch">Don't have an account? <Link to={"/register"}>Register</Link></p>
      </section>
    </main>
  )
}   

export default Login
