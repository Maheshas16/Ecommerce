import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const DashNavBar = () => {
    const navigate = useNavigate();

    // Logout function
    const handleLogout = () => {
        const confirmLogout = window.confirm("Are you sure you want to log out?");
        if (confirmLogout){
            //     localStorage.removeItem("LoggedIn");
            // localStorage.removeItem("token");
            localStorage.clear();
        alert("👋 Logged out successfully!");
        navigate("/"); // redirect to login page
        }
        else{
    
        }
    };

    return (
        <>
            <div style={{ display: "flex", flexDirection: "column", height: "100vh", backgroundColor: "yellow", width: "20vw", justifyContent:"space-between",position:"fixed" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginLeft: "10px",marginTop:"20px"}}>
                    <h2><Link to='/dashboard' className='textDeco'><i class="bi bi-grid-fill"></i> DashBoard</Link></h2>
                    {/* <h2> <Link to='/dashboard/users' className='textDeco'><i class="bi bi-people-fill"></i> Users</Link></h2> */}
                    <h2><Link to='/dashboard/products' className='textDeco'><i class="bi bi-box-seam-fill"></i> Products</Link></h2>
                </div>

                <button
                    onClick={handleLogout}
                    style={{
                        marginLeft: "20px",
                        padding: "10px 10px",
                        backgroundColor: "#007bff",
                        border: "none",
                        color: "white",
                        borderRadius: "5px",
                        cursor: "pointer",
                        width: "100px",
                        marginBottom:"30px"
                    }}
                >
                    Log Out
                </button>
            </div>
        </>
    )
}

export default DashNavBar   