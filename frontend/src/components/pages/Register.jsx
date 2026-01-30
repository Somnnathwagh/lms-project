import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import Layout from "../common/Layout";
import { apiUrl } from "../common/Config";


// api url 
// http://localhost:8000/api/register

const Register = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(`${apiUrl}register`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Success:", response.data);
      alert(response.data.message); // success toast / message

    } catch (error) {
      console.log("Error:", error.response?.data);

      // Laravel validation errors
      if (error.response?.data?.errors) {
        Object.keys(error.response.data.errors).forEach((field) => {
          alert(`${field}: ${error.response.data.errors[field][0]}`);
        });
      } else if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("Something went wrong!");
      }
    }
  };

  return (
    <Layout>
      <div className="container py-5 mt-5">
        <div className="d-flex align-items-center justify-content-center">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="card border-0 shadow register" style={{ minWidth: "400px" }}>
              <div className="card-body p-4">
                <h3 className="border-bottom pb-3 mb-3">Register</h3>

                {/* Name */}
                <div className="mb-3">
                  <label className="form-label" htmlFor="name">
                    Name
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    placeholder="Name"
                    {...register("name", {
                      required: "The name field is required",
                      minLength: {
                        value: 3,
                        message: "Name must be at least 3 characters"
                      }
                    })}
                  />
                  {errors.name && (
                    <div className="invalid-feedback">{errors.name.message}</div>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label" htmlFor="email">
                    Email
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    placeholder="Email"
                    {...register("email", {
                      required: "The email field is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email.message}</div>
                  )}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label" htmlFor="password">
                    Password
                  </label>
                  <input
                    type="password"
                    className={`form-control ${errors.password ? "is-invalid" : ""}`}
                    placeholder="Password"
                    {...register("password", {
                      required: "The password field is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters"
                      }
                    })}
                  />
                  {errors.password && (
                    <div className="invalid-feedback">{errors.password.message}</div>
                  )}
                </div>

                <div className="mb-3">
                  <button type="submit" className="btn btn-primary w-100">
                    Register
                  </button>
                </div>

                <div className="d-flex justify-content-center py-3">
                  Already have an account? &nbsp;
                  <Link className="text-secondary" to={`/account/login`}>
                    Login
                  </Link>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Register;
