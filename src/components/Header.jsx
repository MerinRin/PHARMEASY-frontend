import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useLocation, useNavigate } from 'react-router-dom';
import { addUserAPI, deleteUserAPI, getAllUsersAPI, updateUserAPI } from '../service/AllAPI';

function Header() {

    const navigate = useNavigate();
    const location = useLocation();
    const isAdmin = location.pathname === "/admindashboard"

    const [userCred, setUserCred] = useState({ email: "", password: "", newpassword: "" })

    const [allUsers, setAllUsers] = useState([]);

    useEffect(() => {
        handleGetAllUsers();
    }, [userCred])

    const refreshPage = () => {
        window.location.reload();
    };
    const handleChange = (e) => {
        setUserCred((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));

    };

    const handleGetAllUsers = async () => {
        try {
            const result = await getAllUsersAPI();
            console.log(result);
            setAllUsers(result);
            

        } catch (error) {
            console.log(error);

        }
    }

    const handleAddUser = async (e) => {
        e.preventDefault();
        try {
            if (!userCred.email || !userCred.password) {
                alert("Enter username and password");
            } else {
                await addUserAPI({ email: userCred.email, password: userCred.password });
                alert("User added successfully!");
                setUserCred({ email: "", password: "" });
                refreshPage();
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleUpdateUser = async (e) => {
        e.preventDefault();
        try {
            if (!userCred.email || !userCred.password || !userCred.newpassword) {
                alert("Fill all feilds");
            } else {
                const user = allUsers.data.find(u => u.email === userCred.email);
                await updateUserAPI(user.id, { email: userCred.email, password: userCred.newpassword });
                alert("User updated successfully!")
                setUserCred({ email: "", password: "", newpassword: "" });
                refreshPage();
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (e) => {
        e.preventDefault();
        try {
            if (!userCred.email || !userCred.password) {
                alert("Fill all feilds");

            } else {
                const user = allUsers.data.find(u => u.email === userCred.email);
                await deleteUserAPI(user.id, userCred);
                alert("User deleted successfully!")
                setUserCred({ email: "", password: "" });
                refreshPage();
            }
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <>
            <Navbar expand="lg" style={{ backgroundColor: "var(--green)" }}>
                <Container fluid className='px-5 '>
                    <img width={110} src="/logowhite.png" alt="" className='img-fluid' />
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className='me-auto w-100 d-flex align-items-center justify-content-between'>
                            <div className='d-flex gap-5 ps-5 fs-6'>
                                <Nav.Link className='text-light' href="#home">Home</Nav.Link>
                                <Nav.Link className='text-light' href="#link">Bills</Nav.Link>
                                {
                                    isAdmin && <NavDropdown
                                        title={
                                            <div className='text-white'>Users</div>
                                        }
                                        id="basic-nav-dropdown"
                                        className="no-caret"
                                        style={{ color: "white" }}>

                                        <NavDropdown
                                            title="Add User"
                                            id="nested-add-user"
                                            drop="end">
                                            <form
                                                onSubmit={handleAddUser}
                                                className="px-4 py-3"
                                                style={{ minWidth: "280px" }}>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Email</label>
                                                    <input
                                                        onChange={handleChange}
                                                        value={userCred.email}
                                                        name="email"
                                                        type="email"
                                                        className="form-control"
                                                        placeholder="Enter email" />
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Password</label>
                                                    <input
                                                        onChange={handleChange}
                                                        value={userCred.password}
                                                        name="password"
                                                        type="password"
                                                        className="form-control"
                                                        placeholder="Enter password" />
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="btn w-100 text-white"
                                                    style={{ backgroundColor: "var(--green)" }}>Add User</button>
                                            </form>
                                        </NavDropdown>

                                        <NavDropdown
                                            title="Update User"
                                            id="nested-update-user"
                                            drop="end">
                                            <form onSubmit={handleUpdateUser} className="px-4 py-3" style={{ minWidth: "280px" }}>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Current Email</label>
                                                    <input onChange={handleChange} value={userCred.email} name='email' type="email" className="form-control" placeholder="Email" />
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Current Password</label>
                                                    <input onChange={handleChange} value={userCred.password} name='password' type="password" className="form-control" placeholder="Password" />
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">New Password</label>
                                                    <input onChange={handleChange} value={userCred.newpassword} name='newpassword' type="password" className="form-control" placeholder="New password" />
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="btn w-100 text-white"
                                                    style={{ backgroundColor: "var(--green)" }}>Update User</button>
                                            </form>
                                        </NavDropdown>

                                        <NavDropdown

                                            title="Delete User"
                                            id="nested-delete-user"
                                            drop="end">
                                            <form onSubmit={handleDelete} className="px-4 py-3" style={{ minWidth: "280px" }}>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Email</label>
                                                    <input onChange={handleChange} type="email" value={userCred.email} name='email' className="form-control" placeholder="Enter email" />
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label fw-semibold">Password</label>
                                                    <input onChange={handleChange} type="password" value={userCred.password} name='password' className="form-control" placeholder="Enter password" />
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="btn w-100 text-white"
                                                    style={{ backgroundColor: "var(--green)" }}>Delete User</button>
                                            </form>
                                        </NavDropdown>

                                        <NavDropdown
                                            title={
                                                <button
                                                    onClick={handleGetAllUsers}
                                                    type="button"
                                                    className="btn text-white"
                                                    style={{ backgroundColor: "var(--green)", width: "120px" }} >
                                                    View All Users
                                                </button>
                                            }
                                            id="nested-delete-user"
                                            drop="down"
                                            className="p-0">
                                            <div
                                                style={{
                                                    maxHeight: "300px",
                                                    overflowY: "auto",
                                                    minWidth: "350px",
                                                }}
                                                className="p-2">
                                                <table className="table table-hover table-bordered align-middle text-center">
                                                    <thead className="table-success sticky-top">
                                                        <tr>
                                                            <th scope="col">Email</th>
                                                            <th scope="col">Password</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>
                                                        {allUsers.data && allUsers.data.map((user) => (
                                                            <tr key={user.id}>
                                                                <td>{user.email}</td>
                                                                <td>{user.password}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>

                                            </div>
                                        </NavDropdown>
                                    </NavDropdown>
                                }
                            </div>
                            <div>
                                <NavDropdown
                                    title={
                                        <div className="d-flex align-items-center">
                                            <img
                                                width={40}
                                                src="user.png"
                                                alt="profile"
                                                className="rounded-circle me-2" />
                                            {isAdmin ? <span className="text-white ps-1">Admin</span> : <span className="text-white ps-1">User</span>}
                                        </div>
                                    }
                                    id="basic-nav-dropdown"
                                    className="no-caret">
                                    <NavDropdown.Item onClick={() => navigate("/admindashboard")} href="#action/3.1">Profile</NavDropdown.Item>
                                    <NavDropdown.Item onClick={() => navigate("/admindashboard")} href="#action/3.2">Settings</NavDropdown.Item>
                                    <NavDropdown.Divider />
                                    <NavDropdown.Item onClick={() => navigate("/login")} href="#action/3.4">Logout</NavDropdown.Item>
                                </NavDropdown>
                            </div>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    )
}

export default Header