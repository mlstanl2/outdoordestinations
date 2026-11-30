import {useEffect,useState} from "react";
import {Routes,Route,NavLink,Navigate} from "react-router-dom";
import {onAuthStateChanged,signOut} from "firebase/auth";
import {auth} from "./firebase";
import Home from "./pages/Home";
import Account from "./pages/Account";
import Explore from "./pages/Explore";
import Saved from "./pages/Saved";
import Contact from "./pages/Contact";
import Planning from "./pages/Planning";
import Password from "./pages/Password";
export default function App(){
 const [user,setUser]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 useEffect(()=>onAuthStateChanged(auth,u=>{setUser(u);setLoading(false)},e=>{setError(e.message);setLoading(false)}),[]);
 async function logout(){setBusy(true);setError("");try{await signOut(auth)}catch(e){setError(e.message)}finally{setBusy(false)}}
 const protect=page=>loading?<p role="status">Checking login…</p>:user?page:<Navigate to="/login" replace/>;
 return <><header><h1>U.S. Parks &amp; Outdoor Destinations</h1><p>Find your next adventure across the United States.</p></header>
 <nav aria-label="Main navigation"><NavLink to="/">Home</NavLink>{user?<><NavLink to="/explore">Explore Parks</NavLink><NavLink to="/planning">Planning Guide</NavLink><NavLink to="/saved">My Saved Parks</NavLink><NavLink to="/contact">Contact Us</NavLink><NavLink to="/password">Change Password</NavLink><button disabled={busy} onClick={logout}>{busy?"Logging out…":"Log Out"}</button></>:<><NavLink to="/login">Log In</NavLink><NavLink to="/signup">Sign Up</NavLink></>}</nav>
 <main>{error&&<p role="alert">{error}</p>}<Routes><Route path="/" element={<Home user={user}/>}/><Route path="/login" element={loading?<p role="status">Checking login…</p>:user?<Navigate to="/explore" replace/>:<Account key="login"/>}/><Route path="/signup" element={loading?<p role="status">Checking login…</p>:user?<Navigate to="/explore" replace/>:<Account key="signup" signup/>}/><Route path="/explore" element={protect(<Explore key={user?.uid} user={user}/>)}/><Route path="/saved" element={protect(<Saved key={user?.uid} user={user}/>)}/><Route path="/contact" element={protect(<Contact key={user?.uid} user={user}/>)}/><Route path="/planning" element={protect(<Planning/>)}/><Route path="/password" element={protect(<Password user={user}/>)}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main><footer>U.S. Parks &amp; Outdoor Destinations · 2026</footer></>;
}
