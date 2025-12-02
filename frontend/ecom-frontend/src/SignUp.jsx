import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const navigate = useNavigate();



    // ✅ Validation Schema
    const validationSchema = Yup.object({
        username: Yup.string().required("username is required").max(15, "Username cannot exceed 10 characters"),
        number: Yup.string()
            .matches(/^[0-9]{10}$/, "Enter 10-digit mobile number")
            .required("Number is required"),
        email: Yup.string().email("Invalid email").required("Email is required").max(20, "Email cannot exceed 20 characters"),
        password: Yup.string()
            .min(6, "Minimum 6 characters")
            .required("Password is required"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref("password")], "Passwords do not match")
            .required("Confirm Password is required"),
    });


    return (
        <div style={{ width: "450px", margin: "20px auto", backgroundColor: "white", boxShadow: "5px 5px 25px 10px rgba(211, 185, 185, 1)", borderRadius: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", margin: "20px" }}>
                <h2 style={{ marginTop: "15px" }}>Create Account</h2>

                <Formik
                    initialValues={{
                        username: "",
                        email: "",
                        number: "",
                        password: "",
                        confirmPassword: "",
                    }}
                    validationSchema={validationSchema}
                    onSubmit={async (values) => {
                        try {
                            let response = await axios.post("http://localhost:7654/registeredUser", values);
                            alert("✅ Registration Successful!");
                            navigate("/");
                        } catch (error) {
                            if (error.response && error.response.status === 400) {
                                alert(error.response.data.message);  // Show user already exists
                            } else {
                                alert("Server Error! Try again.");
                            }
                        }
                    }}

                >
                    <Form>
                        {/* Name */}
                        <label>Username <span style={{ color: "red" }}>*</span></label>
                        <Field name="username" className="form-control" />
                        <ErrorMessage name="username" component="div" className="text-danger" />

                        {/* Number */}
                        <label>Mobile Number <span style={{ color: "red" }}>*</span></label>
                        <Field name="number" className="form-control" />
                        <ErrorMessage name="number" component="div" className="text-danger" />


                        {/* Email */}
                        <label>Email <span style={{ color: "red" }}>*</span></label>
                        <Field name="email" type="email" className="form-control" />
                        <ErrorMessage name="email" component="div" className="text-danger" />

                        {/* Password */}
                        <div style={{ position: "relative" }}>
                            <label>Password <span style={{ color: "red" }}>*</span></label>
                            <Field
                                type={showPassword ? "text" : "password"}
                                name="password"
                                className="form-control"
                            />
                            <span
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: "absolute",
                                    top: "67%",
                                    right: "28px",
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

                        {/* Confirm Password */}
                        <div style={{ position: "relative" }}>
                            <label>Confirm Password <span style={{ color: "red" }}>*</span></label>
                            <Field
                                name="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                className="form-control"
                            />
                            <span
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                style={{
                                    position: "absolute",
                                    top: "70%",
                                    right: "28px",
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
                            name="confirmPassword"
                            component="div"
                            className="text-danger"
                        />

                        <br />

                        {/* Submit Button */}
                        <button type="submit" className="btn btn-primary w-100" style={{ marginBottom: "20px" }}>
                            Submit
                        </button>
                    </Form>
                </Formik>
            </div>
        </div>
    );
};

export default Signup;