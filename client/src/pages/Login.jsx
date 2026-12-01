import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[error,setError]=useState("");
  const {login}=useAuth(),navigate=useNavigate();
  const submit=async e=>{e.preventDefault();setError("");try{const user=await login(email,password);navigate(user.role==="admin"?"/admin":"/");}catch(err){setError(err.response?.data?.message || "Login failed");}};
  return <main className="auth-page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">WELCOME BACK</p><h1>Customer Login</h1>{error&&<p className="error">{error}</p>}<label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="primary-btn">LOGIN</button><p>New to SoleStyle? <Link to="/register">Create account</Link></p><Link to="/admin-login">Admin login</Link></form></main>;
}
