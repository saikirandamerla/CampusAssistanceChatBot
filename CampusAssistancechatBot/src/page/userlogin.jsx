import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import supabase from '../supabase/supabase.js';

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [existingUsers, setExistingUsers] = useState([]);
  const [showUsers, setShowUsers] = useState(false);
  const navigate = useNavigate();

  // Email validation function
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@iare\.ac\.in$/;
    return emailRegex.test(email);
  };

  // Fetch existing users from the database
  const fetchExistingUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('users') // Replace 'users' with your actual table name
        .select('*')
        .limit(10); // Limit to first 10 users for display

      if (error) {
        console.error('Error fetching users:', error);
        return;
      }

      if (data) {
        setExistingUsers(data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!email || !password) {
      setErrorMessage("Please fill all fields");
      return;
    }

    if (!validateEmail(email)) {
      setErrorMessage("Please use college email address");
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (error) {
        setErrorMessage("Invalid email or password");
        return;
      }

      if (data?.session) {
        setSuccessMessage("Login successful! Redirecting...");
        localStorage.setItem('user', JSON.stringify(data.user));
        setTimeout(() => {
          navigate("/user");
        }, 1500);
      }
    } catch (err) {
      setErrorMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };



  return (
    <>
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          body, html {
            margin: 0;
            padding: 0;
            height: 100%;
            width: 100%;
            overflow: hidden;
          }
        `}
      </style>
      <div style={styles.container}>
        <form
          style={styles.form}
          onSubmit={handleLogin}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.02)";
            e.currentTarget.style.transition = "transform 0.3s ease";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <h2 style={styles.title}>Login</h2>

          <input
            type="email"
            placeholder="username@iare.ac.in"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div style={styles.passwordWrapper}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {errorMessage && (
            <div style={styles.errorMessage}>
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div style={styles.successMessage}>
              {successMessage}
            </div>
          )}

          <button type="submit" style={styles.button} disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </>
  );
}

function HomePage() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      localStorage.removeItem('user');
      navigate("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <div style={{ ...styles.container, backgroundColor: "#1b1b1b", color: "white" }}>
      <h1>Welcome Home 🎉</h1>
      <button onClick={handleLogout} style={styles.button}>
        Logout
      </button>
    </div>
  );
}


// Inline Styles
const styles = {
  container: {
    display: "flex",
    height: "100vh",
    width: "100vw",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, skyblue, green, black)",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    margin: 0,
    padding: 0,
    overflow: "hidden",
  },
  form: {
    backgroundColor: "rgba(0,0,0,0.7)",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0px 0px 20px rgba(255,255,255,0.3)",
    width: "400px",
    textAlign: "center",
    minHeight: "500px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  title: {
    color: "white",
    marginBottom: "30px",
    fontSize: "32px",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "2px solid rgba(255,255,255,0.3)",
    outline: "none",
    fontSize: "16px",
    backgroundColor: "rgba(255,255,255,0.1)",
    color: "white",
    transition: "border-color 0.3s ease",
  },
  button: {
    width: "100%",
    padding: "15px",
    backgroundColor: "skyblue",
    color: "black",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "18px",
    marginTop: "10px",
    transition: "background-color 0.3s ease, transform 0.2s ease",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
  passwordWrapper: {
    position: "relative",
  },
  eyeIcon: {
    position: "absolute",
    right: "15px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    color: "white",
    background: "rgba(0,0,0,0.5)",
    borderRadius: "50%",
    width: "32px",
    height: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    transition: "background-color 0.3s ease",
    marginTop: "-10px",
  },
  linkText: {
    marginTop: "20px",
    color: "white",
    fontSize: "16px",
  },
  link: {
    color: "skyblue",
    textDecoration: "none",
  },
  errorMessage: {
    color: "#ff6b6b",
    backgroundColor: "rgba(255, 107, 107, 0.1)",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: "16px",
    border: "1px solid rgba(255, 107, 107, 0.3)",
  },
  successMessage: {
    color: "#51cf66",
    backgroundColor: "rgba(81, 207, 102, 0.1)",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: "16px",
    border: "1px solid rgba(81, 207, 102, 0.3)",
  },
  usersList: {
    marginTop: "15px",
    padding: "10px",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: "5px",
    maxHeight: "200px",
    overflowY: "auto",
  },
  userItem: {
    padding: "5px 0",
    borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
    fontSize: "12px",
  },
};

export default LoginPage;
