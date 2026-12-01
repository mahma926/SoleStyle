import { useAuth } from "../context/AuthContext";
export default function Profile() {
  const {user}=useAuth();
  return <main className="shop-page"><div className="shop-header"><h1>MY PROFILE.</h1></div><div className="auth-card"><p>Name: {user?.name}</p><p>Email: {user?.email}</p><p>Account type: {user?.role}</p></div></main>;
}
