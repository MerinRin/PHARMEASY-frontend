import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdmins, getAllUsersAPI } from '../service/AllAPI';

function LoginPage() {
  const navigate = useNavigate();
  const [logindata, setLogindata] = useState({ email: "", password: "" });
  const [allUsers, setAllUsers] = useState([]);

  const handleChange = (e) => {
    setLogindata(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Fetch all users once when the component mounts
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const result = await getAllUsersAPI();
        setAllUsers(result.data); // Use only the data array
      } catch (error) {
        console.log(error);
      }
    };
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!logindata.email || !logindata.password) {
      alert("Enter username and password");
      return;
    }

    try {
      const adminRes = await getAdmins();
      const admin = adminRes.data[0];

      // Check if login is admin
      if (admin.email === logindata.email) {
        if (admin.password === logindata.password) {
          navigate("/admindashboard");
        } else {
          alert("Incorrect Password");
        }
        return;
      }

      // Check users
      const user = allUsers.find(u => u.email === logindata.email);
      if (user) {
        if (user.password === logindata.password) {
          navigate("/userdashboard");
        } else {
          alert("Incorrect Password");
        }
      } else {
        alert("User with this email does not exist!");
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        <div className="col-md-6 d-flex flex-column justify-content-center align-items-center text-dark" style={{ backgroundColor: "var(--green)" }}>
          <img width={500} src="/logowhite.png" alt="logo" className='img-fluid' />
          <p className='fw-normal text-light mt-md-2 fs-5' style={{ fontStyle: "italic" }}>
            Because healthcare deserves efficiency.
          </p>
        </div>
        <div className="col-md-6 d-flex flex-column justify-content-center align-items-center" style={{ color: "var(--green)" }}>
          <h1>Welcome to PharmEasy</h1>
          <h5 className='my-3'>Login to continue.</h5>
          <form style={{ width: "300px" }} onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input onChange={handleChange} name="email" type="email" className="form-control" placeholder="Enter your email" />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input onChange={handleChange} name="password" type="password" className="form-control" placeholder="Enter your password" />
            </div>
            <div className='mb-1'>
              <a href='' className='underline' style={{ color: "var(--green)" }}>Forgot Password?</a>
            </div>
            <button style={{ backgroundColor: "var(--green)" }} type="submit" className="btn w-100 text-white">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
