import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[error,setError]=useState("");
  const {login}=useAuth(),navigate=useNavigate();
  const submit=async e=>{e.preventDefault();setError("");try{await login(email,password,true);navigate("/admin");}catch(err){setError(err.response?.data?.message || "Admin login failed");}};
  return <main className="auth-page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">SOLESTYLE MANAGEMENT</p><h1>Admin Login</h1>{error&&<p className="error">{error}</p>}<label>Admin Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="primary-btn">ADMIN SIGN IN</button><Link to="/login">Customer login</Link></form></main>;
}
