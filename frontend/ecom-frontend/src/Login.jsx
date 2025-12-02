import React, { useEffect, useState } from 'react'
import './App.css'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";
import axios from 'axios'
import { jwtDecode } from "jwt-decode";


const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const validationSchema = Yup.object({
        email: Yup.string().required("Enter  email"),
        password: Yup.string().required("Password is required")
    });

    return (
        <>
            <div className='container'>
                <div className='row' style={{ display: "flex", gap: "100px", justifyContent: "center" }}>
                    <div className='col-5' style={{ height: "400px", backgroundColor: "", marginTop: "20px", display: "flex", width: "500px" }} >
                        <div style={{ width: "200px", height: "300px", marginTop: "120px" }}>
                            <img src="https://d1u4v6449fgzem.cloudfront.net/2020/03/The-Ecommerce-Business-Model-Explained.jpg" alt="" style={{ height: "100%", width: "100%", objectFit: "cover", borderRadius: "10px", transform: "rotate(-10deg)", transition: "transform 0.5s ease" }} />
                        </div >

                        <div style={{ width: "300px", height: "400px", marginTop: "60px" }} >
                            <img src="https://img.freepik.com/free-photo/showing-cart-trolley-shopping-online-sign-graphic_53876-133967.jpg?semt=ais_hybrid&w=740&q=80" alt="" style={{ height: "100%", width: "100%", objectFit: "cover", borderRadius: "10px" }} />
                        </div>

                        <div style={{ width: "200px", height: "300px", marginTop: "120px" }}>
                            <img src="https://pagecreative.co.uk/wp-content/uploads/2023/10/AdobeStock_223290240-1-2-scaled.jpeg" alt="" style={{ height: "100%", width: "100%", objectFit: "cover", borderRadius: "10px", transform: "rotate(10deg)", transition: "transform 0.5s ease" }} />
                        </div>
                    </div>

                    <div className='col-5' style={{
                        height: "500px", display: "flex", justifyContent: "center", flexDirection: "column", backgroundColor: "white", boxShadow: "5px 5px 25px 10px rgba(237, 114, 110, 0.77)", borderRadius: "30px", marginTop: "20px", width: "400px"
                    }}>
                        <h1 style={{ fontFamily: "cursive", textAlign: "center", marginBottom: "30px" }}>Ecommerce</h1>

                        <Formik
                            initialValues={{ email: "", password: "" }}
                            validationSchema={validationSchema}
                            onSubmit={async (values, { resetForm }) => {
                                try {
                                    const response = await axios.post(
                                        "http://localhost:7654/login",
                                        values
                                    );

                                    alert(response.data.message);
                                    console.log("User:", response.data.user);

                                    //  store token + user info
                                    localStorage.setItem("user", JSON.stringify(response.data.user));
                                    localStorage.setItem("token", response.data.token);
                                    localStorage.setItem("LoggedIn", "true")

                                    // Decode token to check role
                                    const decoded = jwtDecode(response.data.token);
                                    console.log("Decoded token:", decoded);

                                    // Navigate based on role
                                    if (decoded.role === "admin") {
                                        navigate("/adminDashboard");
                                    } else {
                                        navigate("/dashboard");
                                    }

                                } catch (err) {
                                    if (err.response) {
                                        alert(err.response.data.message);
                                    } else {
                                        alert("Something went wrong!");
                                    }
                                }
                                resetForm();
                            }}
                        >
                            <Form style={{ display: "flex", flexDirection: "column", padding: "0 40px", gap: "20px" }}>
                                {/* Username/Email/Phone */}
                                {/* <label>Username / Email / Phone</label> */}
                                <Field
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter email"
                                />
                                <ErrorMessage
                                    name="email"
                                    component="div"
                                    className="text-danger"
                                />

                                {/* Password */}
                                {/* <label style={{ marginTop: "15px" }}>Password</label> */}
                                <div style={{ position: "relative" }}>
                                    <Field
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        className="form-control"
                                        placeholder="Enter your password"
                                    />



                                    <span
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{
                                            position: "absolute",
                                            top: "55%",
                                            right: "20px",
                                            transform: "translateY(-50%)",
                                            cursor: "pointer",
                                            color: "gray",
                                            fontSize: "18px"
                                        }}
                                    >
                                        <i className={`bi ${showPassword ? "bi-eye" : "bi-eye-slash"}`}></i>
                                    </span>
                                </div>

                                <ErrorMessage
                                    name="password"
                                    component="div"
                                    className="text-danger"
                                />

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    style={{ marginTop: "20px" }}
                                >
                                    Log In
                                </button>
                            </Form>
                        </Formik>




                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <hr style={{ width: "100px", border: "1px solid #ccc" }} />
                            <span style={{ margin: "0 10px", color: "#777" }}>OR</span>
                            <hr style={{ width: "100px", border: "1px solid #ccc" }} />
                        </div>
                        <div style={{ display: "flex", justifyContent: "center" }}>
                            <p style={{ marginTop: "15px" }}>Don't have an account? <Link to='/signUp'> Sign up </Link></p>
                        </div>

                    </div>
                </div>

            </div>
        </>
    )
}

export default Login















// import React from "react";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();

//   // ✅ Validation Schema
//   const validationSchema = Yup.object({
//     identifier: Yup.string().required("Enter username, email, or phone"),
//     password: Yup.string().required("Password is required"),
//   });

//   return (
//     <div className="container">
//       <div
//         className="row"
//         style={{ display: "flex", gap: "100px", justifyContent: "center" }}
//       >
//         {/* 🧾 Login Form Section */}
//         <div
//           className="col-5"
//           style={{
//             height: "500px",
//             display: "flex",
//             justifyContent: "center",
//             flexDirection: "column",
//             backgroundColor: "white",
//             boxShadow: "5px 5px 25px 10px rgba(237, 114, 110, 0.77)",
//             borderRadius: "30px",
//             marginTop: "20px",
//             width: "400px",
//           }}
//         >
//           <h1
//             style={{
//               fontFamily: "cursive",
//               textAlign: "center",
//               marginBottom: "30px",
//             }}
//           >
//             Flipkart
//           </h1>

//           <Formik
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

//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               marginTop: "15px",
//             }}
//           >
//             <hr style={{ width: "100px", border: "1px solid #ccc" }} />
//             <span style={{ margin: "0 10px", color: "#777" }}>OR</span>
//             <hr style={{ width: "100px", border: "1px solid #ccc" }} />
//           </div>

//           <div style={{ display: "flex", justifyContent: "center" }}>
//             <p style={{ marginTop: "15px" }}>
//               Don't have an account? <Link to="/signUp">Sign up</Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
