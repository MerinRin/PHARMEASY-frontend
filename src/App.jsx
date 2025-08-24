import './App.css'
import { Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import LoginPage from "/src/pages/LoginPage";
import AdminDashboard from "/src/pages/AdminDashboard";
import UserDashboard from "/src/pages/UserDashboard";
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {

  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <>

     {!isLoginPage && <Header />}

      
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<LoginPage/>} />
            <Route path="/admindashboard" element={<AdminDashboard />} />
            <Route path="/userdashboard" element={<UserDashboard />} />
          </Routes>
      

      {!isLoginPage && <Footer />}
    </>
  )
}

export default App
