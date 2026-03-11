import React, { useState } from "react";
import bgImage from '../assets/bg-login.jpg'; 
import logoImage from '../assets/logo.png'; 

const styles = {
  container: {
    display: "flex", justifyContent: "flex-end", alignItems: "center",
    height: "100vh", width: "100vw",
    backgroundImage: `url(${bgImage})`, backgroundSize: "cover", backgroundPosition: "center",
    fontFamily: "'Kanit', sans-serif", position: "relative", overflow: "hidden",
  },
  overlay: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0, 0, 0, 0.4)", zIndex: 1 },
  logoSection: { position: "absolute", top: "40px", left: "50px", zIndex: 2, display: "flex", alignItems: "center", color: "white" },
  logoImg: { height: "80px", marginRight: "15px" },
  loginBox: {
    position: "relative", zIndex: 2, marginRight: "10%", 
    backgroundColor: "rgba(0, 0, 0, 0.75)", backdropFilter: "blur(10px)",
    padding: "40px", borderRadius: "10px", width: "400px", color: "white", boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
  },
  input: {
    width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "5px", border: "1px solid #555",
    backgroundColor: "rgba(255,255,255,0.1)", color: "white", fontSize: "16px", outline: "none", boxSizing: "border-box"
  },
  button: {
    width: "100%", padding: "12px", borderRadius: "5px", border: "none",
    background: "linear-gradient(to right, #27ae60, #2ecc71)", color: "white", fontSize: "18px", fontWeight: "bold", cursor: "pointer", marginTop: "10px",
  },
  errorText: { color: "#ef4444", fontSize: "14px", marginBottom: "15px", textAlign: "center", backgroundColor: "rgba(239, 68, 68, 0.1)", padding: "10px", borderRadius: "5px" }
};

const LoginPage = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // เก็บข้อความ Error

  const handleLogin = (e) => {
    e.preventDefault();
    setError(""); // เคลียร์ Error ก่อน

    // --- ระบบ Validation จำลอง ---
    if (!username || !password) {
      setError("กรุณากรอก Username และ Password ให้ครบถ้วน");
      return;
    }

    // กำหนดรหัสผ่านสำหรับการทดสอบ (คุณสามารถเปลี่ยนได้ตามต้องการ)
    const mockUser = "student";
    const mockPass = "123456";

    if (username === mockUser && password === mockPass) {
      // ล็อกอินสำเร็จ ส่งชื่อผู้ใช้ไปหน้า Map
      onLoginSuccess({ username: "Student Silpakorn", role: "นักศึกษา" }); 
    } else {
      setError("Username หรือ Password ไม่ถูกต้อง (ลองใช้ student / 123456)");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>
      
      <div style={styles.logoSection}>
        <img src={logoImage} alt="Logo" style={styles.logoImg} />
        <div>
          <h1 style={{ margin: 0, fontSize: "2.5rem", fontWeight: "bold" }}>SILPAKORN UNIVERSITY</h1>
          <h2 style={{ margin: 0, fontSize: "1.2rem", color: "#f1c40f", letterSpacing: "1px" }}>FACULTY OF ENGINEERING</h2>
        </div>
      </div>

      <div style={styles.loginBox}>
        <h2 style={{ textAlign: "center", marginBottom: "5px", fontSize: "2rem" }}>Sign In</h2>
        <p style={{ textAlign: "center", color: "#aaa", marginBottom: "20px" }}>เข้าสู่ระบบสำหรับนักศึกษาศิลปากร</p>

        {/* แสดง Error Alert */}
        {error && <div style={styles.errorText}>{error}</div>}

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username (ลองใช้ student)"
            style={styles.input}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password (ลองใช้ 123456)"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" style={styles.button}>Login</button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;