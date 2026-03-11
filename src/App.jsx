// src/App.jsx
import React, { useState } from "react";
import MapPage from "./pages/MapPage.jsx";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc', // สีพื้นหลังตาม Dark Mode
      transition: 'background-color 0.3s ease'
    }}>
      <MapPage 
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />
    </div>
  );
}

export default App;