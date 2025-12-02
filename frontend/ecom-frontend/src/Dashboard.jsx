import { Outlet, useLocation } from "react-router-dom";
import DashNavBar from "./DashNavBar";
import { useEffect } from "react";
import axios from "axios";

const Dashboard = () => {
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem("user"));
    const showWelcome =
        location.pathname === "/dashboard"
    // || (I also use this double straight line symbol betwen these to loacation.pathname)
    location.pathname === "/dashboard/users"   // (if I want welome? dashboard to both dashboard page and usrs page except product)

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
        <div style={{ display: "flex", gap: "10px", marginTop: "0px" }}>
            <div>
                <DashNavBar />
            </div>

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    marginLeft:"20vw"
                }}
            >
                {/* ✅ Only show this if we’re exactly on /dashboard */}
                {showWelcome && (
                    <>
                        <h1 style={{marginLeft:"20vw"}}>Welcome to Dashboard</h1>
                        {user && (
                            <p style={{ marginTop: "1px",marginLeft:"20vw" }}>
                                Logged in as <strong>{user.username}</strong> ({user.role})
                            </p>
                        )}
                    </>
                )}

                {/* Always render nested routes */}
                <Outlet />
            </div>
        </div>
    );
};

export default Dashboard;
