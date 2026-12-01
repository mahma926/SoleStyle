import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [name,setName]=useState(""),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[error,setError]=useState("");
  const {register}=useAuth(),navigate=useNavigate();
  const submit=async e=>{e.preventDefault();setError("");try{await register(name,email,password);navigate("/");}catch(err){setError(err.response?.data?.message || "Registration failed");}};
  return <main className="auth-page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">JOIN SOLESTYLE</p><h1>Create Account</h1>{error&&<p className="error">{error}</p>}<label>Full name<input required value={name} onChange={e=>setName(e.target.value)}/></label><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password (minimum 8 characters)<input type="password" minLength="8" required value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="primary-btn">CREATE ACCOUNT</button><p>Already registered? <Link to="/login">Login</Link></p></form></main>;
}
