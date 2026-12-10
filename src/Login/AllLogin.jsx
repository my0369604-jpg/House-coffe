import React, { useState } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import AllCompo from "../Compo/AllCompo";
import { CartProvider } from "react-use-cart";

function AllLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email.trim() === "" || password.trim() === "") {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please fill in all fields!",
        confirmButtonColor: "#d33",
        width: "300px",
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Welcome Back!",
      text: "Logged in successfully.",
      confirmButtonColor: "#0c924d",
      timer: 1500,
      showConfirmButton: false,
    });

    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <CartProvider>
      <AllCompo />

      <div className="login-wrapper">
        <div className="login-bg-shape login-bg-shape-1"></div>
        <div className="login-bg-shape login-bg-shape-2"></div>

        <div className="login-card">
          <a href="#login" onClick={(e) => e.preventDefault()} className="login-brand">
            <i className="bi bi-asterisk"></i>
            <span>Cafe House</span>
          </a>

          <p className="login-subtitle">Please sign in to access your dashboard</p>

          <form id="loginForm" className="needs-validation" noValidate onSubmit={handleLogin}>
            <div className="login-form-group">
              <label htmlFor="email" className="login-form-label">
                Email Address
              </label>
              <div className="login-input-group">
                <i className="bi bi-envelope input-icon"></i>
                <input
                  type="email"
                  id="email"
                  className="login-input"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="login-form-group">
              <label htmlFor="password" className="login-form-label">
                Password
              </label>
              <div className="login-input-group">
                <i className="bi bi-shield-lock input-icon"></i>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className="login-input login-input-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  id="toggle-password"
                  aria-label="Show password"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="custom-control-label">
                <input type="checkbox" className="custom-checkbox-input" id="rememberMe" />
                <span>Remember Me</span>
              </label>
              <a href="#forgot" onClick={(e) => e.preventDefault()} className="forgot-password-link">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="btn-login" id="btn-submit">
              <span>Sign In to Dashboard</span>
              <i className="bi bi-arrow-right"></i>
            </button>
          </form>

          <div className="login-divider">Or sign in with</div>

          <div className="social-login-grid">
            <button className="btn-social" type="button" id="btn-google">
              <i className="bi bi-google text-danger"></i>
              <span>Google</span>
            </button>
            <button className="btn-social" type="button" id="btn-github">
              <i className="bi bi-github"></i>
              <span>GitHub</span>
            </button>
          </div>

          <p className="login-footer-text">
            Don't have an account?{" "}
            <a href="#register" onClick={(e) => e.preventDefault()} id="link-register">
              Register Now
            </a>
          </p>
        </div>
      </div>
    </CartProvider>
  );
}

export default AllLogin;