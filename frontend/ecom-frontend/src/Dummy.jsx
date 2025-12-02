//  <Formik
//             initialValues={{ identifier: "", password: "" }}
//             validationSchema={validationSchema}
//             onSubmit={async (values, { resetForm }) => {
//               try {
//                 const response = await axios.post(
//                   "http://localhost:7654/login",
//                   values
//                 );

//                 alert(response.data.message);
//                 console.log("User:", response.data.user);

//                 // store user info
//                 localStorage.setItem(
//                   "user",
//                   JSON.stringify(response.data.user)
//                 );

//                 navigate("/dashboard"); // redirect
//               } catch (err) {
//                 if (err.response) {
//                   alert(err.response.data.message);
//                 } else {
//                   alert("Something went wrong!");
//                 }
//               }
//               resetForm();
//             }}
//           >
//             <Form style={{ display: "flex", flexDirection: "column", padding: "0 40px" }}>
//               {/* Username/Email/Phone */}
//               <label>Username / Email / Phone</label>
//               <Field
//                 name="identifier"
//                 className="form-control"
//                 placeholder="Enter username, email or phone"
//               />
//               <ErrorMessage
//                 name="identifier"
//                 component="div"
//                 className="text-danger"
//               />

//               {/* Password */}
//               <label style={{ marginTop: "15px" }}>Password</label>
//               <Field
//                 name="password"
//                 type="password"
//                 className="form-control"
//                 placeholder="Enter your password"
//               />
//               <ErrorMessage
//                 name="password"
//                 component="div"
//                 className="text-danger"
//               />

//               <button
//                 type="submit"
//                 className="btn btn-primary w-100"
//                 style={{ marginTop: "20px" }}
//               >
//                 Log In
//               </button>
//             </Form>
//           </Formik>



import { Outlet, useLocation } from "react-router-dom";
import DashNavBar from "./DashNavBar";

const Dashboard = () => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));
  const showWelcome = location.pathname === "/dashboard";

  return (
    <div style={{ display: "flex", gap: "300px" }}>
      <div>
        <DashNavBar />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* ✅ Only show this if we’re exactly on /dashboard */}
        {showWelcome && (
          <>
            <h1>Welcome to Dashboard</h1>
            {user && (
              <p style={{ marginTop: "10px" }}>
                Logged in as <strong>{user.username}</strong>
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













 const [allUser,setAllUser]=useState("")

      let getAllUser=async()=>{
        let response=await axios.get("http://localhost:7654/allUsers")
        console.log(response)
      }

      getAllUser();

      useEffect(()=>{
       
      },[])



      import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const AdminDashUser = () => {
  const [allUsers, setAllUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:7654/allUsers", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setAllUsers(response.data.users);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  // DELETE USER
  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`http://localhost:7654/deleteUser/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      alert("User deleted successfully!");
      fetchUsers();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  // EDIT USER
  const editUser = (id) => {
    navigate(`/editUser/${id}`);
  };

  return (
    <>
      <h1>Users List</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Number</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {allUsers.map((u, i) => (
            <tr key={i}>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.number}</td>
              <td>{u.role}</td>

              <td>
                <button 
                  style={{ marginRight: "10px" }} 
                  onClick={() => editUser(u._id)}
                >
                  Edit
                </button>

                <button 
                  style={{ backgroundColor: "lightcoral" }}
                  onClick={() => deleteUser(u._id)}
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default AdminDashUser;

