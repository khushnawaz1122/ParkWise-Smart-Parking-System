import React from 'react';
import { Navigate,Route,Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import FindParking from './pages/FindParking';
import ParkingDetail from './pages/ParkingDetail';
import Auth from './pages/Auth';
import Bookings from './pages/Bookings';
import Admin from './pages/Admin';
import { AuthProvider,useAuth } from './context/AuthContext';

function Guard({children,admin=false}) {
 const {user,loading}=useAuth();
 if(loading)return <main className="page">Loading...</main>;
 if(!user)return <Navigate to="/login" replace/>;
 if(admin&&user.role!=='admin')return <Navigate to="/find" replace/>;
 return children;
}
function Layout(){return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/find" element={<FindParking/>}/><Route path="/parking/:id" element={<ParkingDetail/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/bookings" element={<Guard><Bookings/></Guard>}/><Route path="/admin" element={<Guard admin><Admin/></Guard>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><footer className="footer">© {new Date().getFullYear()} ParkWise · Smart parking, made simple</footer></>}
export default function App(){return <AuthProvider><Layout/></AuthProvider>}
