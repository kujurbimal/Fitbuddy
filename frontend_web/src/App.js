import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Diet from "./components/Diet/Diet";
import Running from "./components/Running";
import Wellness from "./components/Wellness";
import Account from "./components/Account";
function App(){return <div className="app-shell"><Navbar/><main className="page-content"><Routes><Route path="/" element={<Diet/>}/><Route path="/diet" element={<Diet/>}/><Route path="/running" element={<Running/>}/><Route path="/wellness" element={<Wellness/>}/><Route path="/account" element={<Account/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main></div>;}
export default App;
