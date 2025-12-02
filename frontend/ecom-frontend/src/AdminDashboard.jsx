import React, { useEffect } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import AdminDashNav from './AdminDashNav'
import axios from 'axios';

const AdminDashboard = () => {
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem("user"));
    const showWelcome =
        location.pathname === "/adminDashboard"

         useEffect(() => {
        axios
            .get("http://localhost:7654/fetchUsers", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
            })
            .then(() => {
                console.log(" Token verified successfully!");
            })
            .catch((err) => {
                console.error(" Token invalid or expired:", err);
                navigate("/"); // redirect to login if invalid
            });
    }, []);
    return (
        <>
            <div style={{ display: "flex",gap:"0px"}}>
                <div>
                    <AdminDashNav></AdminDashNav>
                </div>
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center"
                    }}
                >
                    {/* ✅ Only show this if we’re exactly on /dashboard */}
                    {showWelcome && (
                        <>
                        <div style={{marginLeft:"40vw",marginTop:"3vh"}}>
                            <h1>Welcome to Dashboard</h1>
                            {user && (
                                <p style={{ marginTop: "10px",marginLeft:"9vw" }}>
                                    Logged in as <strong>{user.username}</strong> ({user.role})
                                </p>
                            )}
                            </div>
                        </>
                    )}

                    {/* Always render nested routes */}
                    <Outlet />
                </div>
            </div>
        </>
    )
}

export default AdminDashboard