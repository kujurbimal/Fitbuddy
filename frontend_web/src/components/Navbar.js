import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => (
  <header style={{background:"#102c25",color:"#fff",padding:"16px 5%",display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,flexWrap:"wrap"}}>
    <strong style={{fontSize:24,letterSpacing:"-1px"}}>Fitbuddy<span style={{color:"#9be3b2"}}>.</span></strong>
    <nav style={{display:"flex",gap:18,flexWrap:"wrap"}}>
      {[["/diet","Food diary"],["/running","Activity"],["/wellness","Wellness"]].map(([to,label]) =>
        <NavLink key={to} to={to} style={({isActive})=>({color:isActive?"#9be3b2":"#fff",textDecoration:"none",fontWeight:600})}>{label}</NavLink>
      )}
    </nav>
    <span style={{fontSize:13,color:"#c9ded4"}}>Your AI Fitness Companion</span>
  </header>
);

export default Navbar;
