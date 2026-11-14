import React from 'react';
import "../auth.form.css";
import {useNavigate, Link} from "react-router"
import {useAuth} from "../hooks/useAuth.js";
import {useState} from "react";

const Register = () => {
  const navigate= useNavigate();

  const {loading, handleRegister}=useAuth();
  const [username,setUsername]= useState("");
  const [email, setEmail]= useState("");
  const [password, setpassword]= useState("");
  const [error, setError]= useState("");
  const handleSubmit=async (e)=>{
    e.preventDefault();
    setError("");
    const result = await handleRegister({username,email,password});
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
          <h2>Create your career<br />preparation workspace.</h2>
          <p>Generate personalised interview preparation plans and ATS-friendly<br />resumes from your job description and experience.</p>
        </div>
      </section>

      <section className="form-container">
        <h1>Register</h1>
        <p className="form-description">Create an account to prepare for interviews and tailor your resume for every opportunity.</p>
        <form onSubmit={handleSubmit}> 
          {error && <p className="auth-error" role="alert">{error}</p>}

           <div className="input-group">
            <label htmlFor="username">Username</label>
            <input onChange={(e)=>{setUsername(e.target.value);}} type="text" id="username" name="username" placeholder="Choose a username" />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input onChange={(e)=>{setEmail(e.target.value);}} type="email" id="email" name="email" placeholder="you@example.com" />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input onChange={(e)=>{setpassword(e.target.value);}} type="password" id="password" name="password" placeholder="Create a password" />
          </div>

          <button type="submit" className="button primary-button">
            Register
          </button>
        </form>
        <p className="auth-switch">Already have an account? <Link to={"/login"}>Login</Link></p>
      </section>
    </main>
  )
}   

export default Register
