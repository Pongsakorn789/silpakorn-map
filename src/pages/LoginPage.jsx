import React, { useState } from "react";
import bgImage from '../assets/bg-login.jpg'; 
import logoImage from '../assets/logo.png'; 


const styles = {
  container: {
    display: "flex",
    justifyContent: "flex-end", 
    alignItems: "center",
    height: "100vh",
    width: "100vw",
    backgroundImage: `url(${bgImage})`, 
    backgroundSize: "cover",
    backgroundPosition: "center",
    fontFamily: "'Kanit', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.4)", 
    zIndex: 1,
  },
  logoSection: {
    position: "absolute",
    top: "40px",
    left: "50px",
    zIndex: 2,
    display: "flex",
    alignItems: "center",
    color: "white",
  },
  logoImg: {
    height: "80px",
    marginRight: "15px",
  },
  loginBox: {
    position: "relative",
    zIndex: 2,
    marginRight: "10%", 
    backgroundColor: "rgba(0, 0, 0, 0.75)", 
    backdropFilter: "blur(10px)",
    padding: "40px",
    borderRadius: "10px",
    width: "400px",
    color: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #555",
    backgroundColor: "rgba(255,255,255,0.1)",
    color: "white",
    fontSize: "16px",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "5px",
    border: "none",
    background: "linear-gradient(to right, #27ae60, #2ecc71)", 
    color: "white",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
  },
  linkText: {
    display: "block",
    textAlign: "center",
    marginTop: "15px",
    color: "#ccc",
    fontSize: "14px",
    textDecoration: "none",
    cursor: "pointer",
  }
};

const LoginPage = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    
    console.log("Login clicked!", username, password);
    alert(`กำลังเข้าสู่ระบบด้วยชื่อ: ${username}`);
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>

      
      <div style={styles.logoSection}>
       
        <img 
          src={logoImage} 
          alt="Logo" 
          style={styles.logoImg} 
        />
        <div>
          <h1 style={{ margin: 0, fontSize: "2.5rem", fontWeight: "bold" }}>SILPAKORN UNIVERSITY</h1>
          <h2 style={{ margin: 0, fontSize: "1.2rem", color: "#f1c40f", letterSpacing: "1px" }}>FACULTY OF ENGINEERING</h2>
        </div>
      </div>

      <div style={styles.loginBox}>
        <h2 style={{ textAlign: "center", marginBottom: "5px", fontSize: "2rem" }}>Sign In</h2>
        <p style={{ textAlign: "center", color: "#aaa", marginBottom: "30px" }}>เข้าสู่ระบบสำหรับนักศึกษาศิลปากร</p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            style={styles.input}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" style={styles.button}>Login</button>
        </form>

        <a href="#" style={styles.linkText}>Forgot Password?</a>
        <a href="#" style={styles.linkText}>Need Help? Contact Support</a>
      </div>
    </div>
  );
};

export default LoginPage;