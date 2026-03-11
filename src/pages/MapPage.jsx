import React, { useState, useRef } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import mapImage from "../assets/1.png";

const locations = [
  { id: "lab1", name: "อาคารปฏิบัติการ (ซ้าย)", category: "lab", keywords: ["อาคารปฏิบัติการ", "lab", "แล็บ"], x: 20.5, y: 22 },
  { id: "lab2", name: "อาคารปฏิบัติการ (ขวา)", category: "lab", keywords: ["อาคารปฏิบัติการ", "lab", "แล็บ"], x: 48.5, y: 22 },
  { id: "gym", name: "โรงยิมใหม่ (เพชรรัตน-สุทธนา)", category: "common", keywords: ["โรงยิม", "ยิม", "เพชรรัตน", "สุทธนา"], x: 82.5, y: 27 },
  { id: "n135", name: "ห้อง n.135", category: "classroom", keywords: ["135", "n135", "n.135"], x: 19.5, y: 35.5 },
  { id: "n136", name: "ห้อง n.136", category: "classroom", keywords: ["136", "n136", "n.136"], x: 23.5, y: 35.5 },
  { id: "n137", name: "ห้อง n.137", category: "classroom", keywords: ["137", "n137", "n.137"], x: 27.5, y: 35.5 },
  { id: "n138", name: "ห้อง n.138", category: "classroom", keywords: ["138", "n138", "n.138"], x: 31, y: 35.5 },
  { id: "n139", name: "ห้อง n.139", category: "classroom", keywords: ["139", "n139", "n.139"], x: 34.5, y: 35.5 },
  { id: "n140-1", name: "ห้อง n.140-1", category: "classroom", keywords: ["140", "141", "n140", "n.140-1"], x: 43.5, y: 36.5 },
  { id: "n142-3", name: "ห้อง n.142-3", category: "classroom", keywords: ["142", "143", "n142", "n.142-3"], x: 50.5, y: 36.5 },
  { id: "n144-6", name: "ห้อง n.144-6", category: "classroom", keywords: ["144", "145", "146", "n144", "n.144-6"], x: 57.5, y: 36.5 },
  { id: "drawing", name: "ห้องเรียนเขียนแบบ", category: "classroom", keywords: ["เขียนแบบ", "drawing", "ห้องเรียนเขียนแบบ"], x: 15.5, y: 70 },
  { id: "smo", name: "SMO (สโมสรนักศึกษา)", category: "common", keywords: ["smo", "สโม", "สโมสร"], x: 15.5, y: 44.5 },
  { id: "wifi", name: "ลาน Wi-Fi", category: "common", keywords: ["wifi", "ไวไฟ", "ลาน wifi"], x: 25.5, y: 45.5 },
  { id: "multipurpose", name: "พื้นที่อเนกประสงค์", category: "common", keywords: ["อเนกประสงค์", "พื้นที่อเนกประสงค์"], x: 35.5, y: 43.5 },
  { id: "culture", name: "ลานวัฒนธรรม", category: "common", keywords: ["วัฒนธรรม", "ลานวัฒนธรรม"], x: 16.5, y: 51.5 },
  { id: "center", name: "ลานกลาง", category: "common", keywords: ["ลานกลาง", "กลาง"], x: 34.5, y: 56.5 },
  { id: "gear", name: "ลานเชียร์", category: "common", keywords: ["เชียร์", "ลานเชียร์", "gear"], x: 31.5, y: 69.5 },
  { id: "front", name: "หน้าคณะ", category: "common", keywords: ["หน้าคณะ"], x: 31.5, y: 75.5 },
  { id: "office", name: "ห้องสำนักงาน", category: "office", keywords: ["สำนักงาน", "office", "ออฟฟิศ"], x: 49, y: 59.5 },
  { id: "auditorium", name: "หอประชุมใหม่", category: "office", keywords: ["หอประชุม", "ประชุม", "หอประชุมใหม่"], x: 60, y: 59.5 },
  { id: "meeting", name: "ห้องประชุม ดร.สมาน 8", category: "office", keywords: ["ห้องประชุม", "สมาน", "ดร.สมาน"], x: 17.5, y: 59.5 },
  { id: "amazon", name: "Cafe Amazon", category: "shop", keywords: ["amazon", "อเมซอน", "กาแฟ", "cafe", "คาเฟ่"], x: 73.5, y: 56.5 },
];

const categories = [
  { id: "all",       label: "ทั้งหมด",    icon: <IconGrid /> },
  { id: "classroom", label: "ห้องเรียน",   icon: <IconBook /> },
  { id: "lab",       label: "ปฏิบัติการ",  icon: <IconFlask /> },
  { id: "office",    label: "สำนักงาน",    icon: <IconBuilding /> },
  { id: "common",    label: "ส่วนกลาง",    icon: <IconTree /> },
  { id: "shop",      label: "ร้านค้า",      icon: <IconCoffee /> },
];

// สีประจำหมวดหมู่ — ใช้ร่วมกันทั้ง pin และ legend
const CATEGORY_COLORS = {
  classroom: { color: "#3b82f6", label: "ห้องเรียน" },
  lab:       { color: "#8b5cf6", label: "ปฏิบัติการ" },
  office:    { color: "#f59e0b", label: "สำนักงาน" },
  common:    { color: "#10b981", label: "ส่วนกลาง" },
  shop:      { color: "#ef4444", label: "ร้านค้า" },
};

// ────────────────────────────────────────────
// ระยะทาง: 1% ของแผนที่ ≈ MAP_SCALE เมตร
// ปรับค่านี้ให้ตรงกับขนาดจริงของแผนที่
// ────────────────────────────────────────────
const MAP_WIDTH_METERS  = 250; // ความกว้างจริงของแผนที่ (เมตร) — ปรับตามจริง
const MAP_HEIGHT_METERS = 200; // ความสูงจริงของแผนที่ (เมตร)  — ปรับตามจริง
const WALK_SPEED_MPS    = 1.2; // ความเร็วเดิน ~1.2 ม./วินาที (72 ม./นาที)

function calcDistance(x1, y1, x2, y2) {
  const dx = ((x2 - x1) / 100) * MAP_WIDTH_METERS;
  const dy = ((y2 - y1) / 100) * MAP_HEIGHT_METERS;
  return Math.sqrt(dx * dx + dy * dy); // เมตร
}

function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters)} ม.`;
  return `${(meters / 1000).toFixed(1)} กม.`;
}

function formatWalkTime(meters) {
  const seconds = meters / WALK_SPEED_MPS;
  if (seconds < 60) return `< 1 นาที`;
  const mins = Math.round(seconds / 60);
  return `~${mins} นาที`;
}

/* ─── SVG Icons ─── */
function IconGrid() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
    </svg>
  );
}
function IconBook() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>
  );
}
function IconFlask() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6l1 9H8L9 3z"/><path d="M6.5 21a5.5 5.5 0 0 0 11 0L17 12H7l-.5 9z"/>
    </svg>
  );
}
function IconBuilding() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 22V12h6v10"/><path d="M3 7h18"/>
    </svg>
  );
}
function IconTree() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-7"/><path d="M17 8a5 5 0 0 0-10 0c0 4 3 7 5 9 2-2 5-5 5-9z"/>
    </svg>
  );
}
function IconCoffee() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
      <line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
    </svg>
  );
}
function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  );
}
function IconX() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  );
}
function IconPin() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
function IconSun() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}
function IconMoon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}
function IconZoomIn() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
    </svg>
  );
}
function IconZoomOut() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      <line x1="8" y1="11" x2="14" y2="11"/>
    </svg>
  );
}
function IconReset() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.95"/>
    </svg>
  );
}
function IconWalk() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="4" r="1.5"/>
      <path d="M9 8l3 2 2-2 1 4-3 1v4"/>
      <path d="M10 18l-1 3M14 18l1 3"/>
    </svg>
  );
}
function IconRuler() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.3 8.7l-9-9a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4z"/>
      <line x1="7.5" y1="10.5" x2="7.5" y2="13.5"/>
      <line x1="10.5" y1="7.5" x2="10.5" y2="10.5"/>
      <line x1="13.5" y1="10.5" x2="13.5" y2="13.5"/>
    </svg>
  );
}
function IconLayers() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
      <polyline points="2 17 12 22 22 17"/>
      <polyline points="2 12 12 17 22 12"/>
    </svg>
  );
}

/* ─── Category Pin SVG ─── */
const CategoryPinIcon = ({ category }) => {
  const color = CATEGORY_COLORS[category]?.color ?? "#64748b";
  return (
    <svg width="28" height="36" viewBox="0 0 28 36" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.35))" }}>
      <path d="M14 1C7.373 1 2 6.373 2 13c0 8.5 12 22 12 22S26 21.5 26 13C26 6.373 20.627 1 14 1z" fill={color} stroke="white" strokeWidth="1.5"/>
      <circle cx="14" cy="13" r="4.5" fill="white"/>
    </svg>
  );
};

/* ─── My Location Marker ─── */
const MyLocationMarker = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" style={{ filter: "drop-shadow(0 2px 6px rgba(16,185,129,0.7))" }}>
    <circle cx="11" cy="11" r="10" fill="#10b981" stroke="white" strokeWidth="2.5"/>
    <circle cx="11" cy="11" r="4" fill="white"/>
  </svg>
);

/* ══════════════════════════════════════════
   Distance Info Card Component
   ══════════════════════════════════════════ */
const DistanceCard = ({ myLocation, destination, isDarkMode, t }) => {
  if (!myLocation || !destination) return null;

  const distMeters = calcDistance(myLocation.x, myLocation.y, destination.x, destination.y);
  const distText   = formatDistance(distMeters);
  const walkText   = formatWalkTime(distMeters);

  // Progress bar: 0–500 ม. = 0–100%
  const progress = Math.min((distMeters / 500) * 100, 100);

  // สีตามระยะ
  const barColor =
    distMeters < 100 ? "#10b981" :
    distMeters < 250 ? "#3b82f6" :
    distMeters < 400 ? "#f59e0b" : "#ef4444";

  return (
    <div
      className="distance-card"
      style={{
        backgroundColor: t.card,
        border: `1px solid ${t.border}`,
        borderLeft: `4px solid ${barColor}`,
      }}
    >
      {/* Row: ระยะทาง + เวลา */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center", flexWrap: "wrap" }}>

        {/* ระยะทาง */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div style={{ color: barColor, display: "flex", alignItems: "center" }}><IconRuler /></div>
          <div>
            <div style={{ fontSize: "0.7rem", color: t.subText, lineHeight: 1 }}>ระยะทาง</div>
            <div style={{ fontSize: "1.05rem", fontWeight: 700, color: t.text, lineHeight: 1.3 }}>{distText}</div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: "1px", height: "32px", backgroundColor: t.border }} />

        {/* เวลาเดิน */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div style={{ color: barColor, display: "flex", alignItems: "center" }}><IconWalk /></div>
          <div>
            <div style={{ fontSize: "0.7rem", color: t.subText, lineHeight: 1 }}>เวลาเดิน</div>
            <div style={{ fontSize: "1.05rem", fontWeight: 700, color: t.text, lineHeight: 1.3 }}>{walkText}</div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: "1px", height: "32px", backgroundColor: t.border }} />

        {/* ปลายทาง */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", flex: 1, minWidth: "120px" }}>
          <div style={{ color: CATEGORY_COLORS[destination.category]?.color ?? "#64748b", display: "flex", alignItems: "center" }}>
            <IconPin />
          </div>
          <div>
            <div style={{ fontSize: "0.7rem", color: t.subText, lineHeight: 1 }}>ปลายทาง</div>
            <div style={{ fontSize: "0.88rem", fontWeight: 600, color: t.text, lineHeight: 1.3 }}>{destination.name}</div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ marginTop: "10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
          <span style={{ fontSize: "0.68rem", color: t.subText }}>จุดเริ่มต้น</span>
          <span style={{ fontSize: "0.68rem", color: t.subText }}>ปลายทาง</span>
        </div>
        <div style={{ height: "6px", borderRadius: "999px", backgroundColor: isDarkMode ? "#334155" : "#e2e8f0", overflow: "hidden" }}>
          <div
            className="progress-fill"
            style={{
              height: "100%",
              width: `${progress}%`,
              backgroundColor: barColor,
              borderRadius: "999px",
            }}
          />
        </div>
        <div style={{ textAlign: "right", marginTop: "3px" }}>
          <span style={{ fontSize: "0.68rem", color: barColor, fontWeight: 600 }}>
            {distMeters < 100 ? "ใกล้มาก" : distMeters < 250 ? "ระยะสั้น" : distMeters < 400 ? "���ะยะกลาง" : "ระยะไกล"}
          </span>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════
   Legend Component (overlay บนแผนที่)
   ══════════════════════════════════════════ */
const MapLegend = ({ isDarkMode, t }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className="legend-panel"
      style={{
        backgroundColor: isDarkMode ? "rgba(15,23,42,0.92)" : "rgba(255,255,255,0.92)",
        border: `1px solid ${t.border}`,
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      {/* Header */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: "6px", background: "none", border: "none", cursor: "pointer",
          color: t.text, padding: 0, width: "100%",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.04em" }}>
          <IconLayers /> สัญลักษณ์
        </span>
        <svg
          width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2.5" strokeLinecap="round"
          style={{ transform: collapsed ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}
        >
          <polyline points="18 15 12 9 6 15"/>
        </svg>
      </button>

      {/* Items */}
      {!collapsed && (
        <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "5px" }}>
          {Object.entries(CATEGORY_COLORS).map(([key, { color, label }]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              {/* Mini pin icon */}
              <svg width="12" height="16" viewBox="0 0 28 36">
                <path d="M14 1C7.373 1 2 6.373 2 13c0 8.5 12 22 12 22S26 21.5 26 13C26 6.373 20.627 1 14 1z" fill={color} stroke="white" strokeWidth="2"/>
                <circle cx="14" cy="13" r="5" fill="white"/>
              </svg>
              <span style={{ fontSize: "0.75rem", color: t.text }}>{label}</span>
            </div>
          ))}
          {/* My Location */}
          <div style={{ display: "flex", alignItems: "center", gap: "7px", marginTop: "2px", paddingTop: "5px", borderTop: `1px solid ${t.border}` }}>
            <svg width="12" height="12" viewBox="0 0 22 22">
              <circle cx="11" cy="11" r="10" fill="#10b981" stroke="white" strokeWidth="2.5"/>
              <circle cx="11" cy="11" r="4" fill="white"/>
            </svg>
            <span style={{ fontSize: "0.75rem", color: t.text }}>ตำแหน่งของคุณ</span>
          </div>
          {/* Route line */}
          <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
            <svg width="20" height="12" viewBox="0 0 20 12">
              <line x1="0" y1="6" x2="20" y2="6" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: "0.75rem", color: t.text }}>เส้นทาง</span>
          </div>
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════════════
   Main Component
   ══════════════════════════════════════════ */
const MapPage = ({ isDarkMode, toggleDarkMode }) => {
  const [searchTerm, setSearchTerm]       = useState("");
  const [activeRoom, setActiveRoom]       = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [myLocation, setMyLocation]       = useState(null);
  const [isSettingLocation, setIsSettingLocation] = useState(false);
  const [notFound, setNotFound]           = useState(false);

  const imageRef = useRef(null);

  /* Theme tokens */
  const t = {
    bg:      isDarkMode ? "#0f172a" : "#f8fafc",
    card:    isDarkMode ? "#1e293b" : "#ffffff",
    border:  isDarkMode ? "#334155" : "#e2e8f0",
    text:    isDarkMode ? "#f1f5f9" : "#0f172a",
    subText: isDarkMode ? "#94a3b8" : "#64748b",
    inputBg: isDarkMode ? "#0f172a" : "#f8fafc",
    accent:  "#2563eb",
    danger:  "#ef4444",
    success: "#10b981",
  };

  /* Handlers */
  const handleSearch = () => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return;
    const result = locations.find(
      (loc) =>
        loc.name.toLowerCase().includes(term) ||
        loc.keywords.some((kw) => kw.toLowerCase().includes(term))
    );
    if (result) {
      setActiveRoom(result.id);
      setActiveCategory("all");
      setNotFound(false);
    } else {
      setNotFound(true);
      setActiveRoom(null);
    }
  };

  const handleKeyPress = (e) => { if (e.key === "Enter") handleSearch(); };

  const clearSearch = () => {
    setSearchTerm("");
    setActiveRoom(null);
    setActiveCategory("all");
    setNotFound(false);
  };

  const handleMapClick = (e) => {
    if (!isSettingLocation || !imageRef.current) return;
    const bounds = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - bounds.left) / bounds.width) * 100;
    const y = ((e.clientY - bounds.top) / bounds.height) * 100;
    setMyLocation({ x, y });
    setIsSettingLocation(false);
  };

  const destination = locations.find((loc) => loc.id === activeRoom);

  const visiblePins =
    activeRoom || activeCategory !== "all"
      ? locations.filter(
          (loc) =>
            (activeRoom && loc.id === activeRoom) ||
            (!activeRoom && loc.category === activeCategory)
        )
      : [];

  return (
    <div style={{ fontFamily: "'Kanit', 'Inter', sans-serif", minHeight: "100vh", backgroundColor: t.bg, display: "flex", flexDirection: "column", transition: "background 0.3s" }}>

      {/* ── Header ── */}
      <header style={{ backgroundColor: t.card, borderBottom: `1px solid ${t.border}`, position: "sticky", top: 0, zIndex: 200, transition: "background 0.3s" }}>
        <div className="header-inner">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "32px", height: "32px", backgroundColor: t.accent, borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>
                <line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: "700", fontSize: "0.95rem", color: t.text, lineHeight: 1.2 }}>คณะวิศวกรรมศาสตร์</div>
              <div style={{ fontSize: "0.72rem", color: t.subText, letterSpacing: "0.03em" }}>CAMPUS MAP</div>
            </div>
          </div>
          <button
            onClick={toggleDarkMode}
            title={isDarkMode ? "Light mode" : "Dark mode"}
            style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: "8px", width: "36px", height: "36px", cursor: "pointer", color: t.text, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
          >
            {isDarkMode ? <IconSun /> : <IconMoon />}
          </button>
        </div>
      </header>

      {/* ── Body ── */}
      <main style={{ flex: 1, padding: "clamp(12px, 3vw, 24px)" }}>
        <div className="card" style={{ backgroundColor: t.card, border: `1px solid ${t.border}` }}>

          {/* Page Title */}
          <div style={{ marginBottom: "20px" }}>
            <h1 style={{ margin: 0, fontSize: "clamp(1.1rem, 2.5vw, 1.35rem)", fontWeight: 700, color: t.text }}>ค้นหาสถานที่</h1>
            <p style={{ margin: "4px 0 0", fontSize: "0.82rem", color: t.subText }}>ระบุตำแหน่งของคุณบนแผนที่ แล้วค้นหาห้องเพื่อดูเส้นทางและระยะทาง</p>
          </div>

          {/* ── Search Row ── */}
          <div className="search-row">
            <div
              className="search-input-group"
              style={{ border: `1px solid ${notFound ? t.danger : activeRoom ? t.accent : t.border}`, backgroundColor: t.inputBg }}
            >
              <span style={{ padding: "0 10px", color: t.subText, display: "flex", alignItems: "center" }}><IconSearch /></span>
              <input
                type="text"
                placeholder="ค้นหา เช่น 135, ลานเชียร์..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setNotFound(false); }}
                onKeyPress={handleKeyPress}
                style={{ flex: 1, border: "none", outline: "none", backgroundColor: "transparent", fontSize: "0.93rem", color: t.text, padding: 0 }}
              />
              {searchTerm && (
                <button onClick={clearSearch} style={{ background: "none", border: "none", cursor: "pointer", color: t.subText, display: "flex", alignItems: "center", padding: "0 8px" }}>
                  <IconX />
                </button>
              )}
              <button
                onClick={handleSearch}
                style={{ margin: "4px", padding: "0 16px", height: "calc(100% - 8px)", backgroundColor: t.accent, color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "0.88rem", fontWeight: 600, whiteSpace: "nowrap", fontFamily: "inherit" }}
              >
                ค้นหา
              </button>
            </div>

            <button
              onClick={() => setIsSettingLocation(!isSettingLocation)}
              className="pin-btn"
              style={{ border: `1px solid ${isSettingLocation ? t.success : t.border}`, backgroundColor: isSettingLocation ? t.success : "transparent", color: isSettingLocation ? "white" : t.text }}
            >
              <IconPin />
              <span>{isSettingLocation ? "ยกเลิก" : "ระบุตำแหน่งฉัน"}</span>
            </button>

            {myLocation && !isSettingLocation && (
              <button
                onClick={() => setMyLocation(null)}
                style={{ background: "none", border: `1px solid ${t.danger}`, borderRadius: "8px", color: t.danger, cursor: "pointer", fontSize: "0.8rem", padding: "0 12px", height: "40px", display: "flex", alignItems: "center", gap: "5px", whiteSpace: "nowrap", fontFamily: "inherit" }}
              >
                <IconX /> ลบตำแหน่ง
              </button>
            )}
          </div>

          {/* Not Found */}
          {notFound && (
            <div style={{ margin: "8px 0 0", padding: "8px 14px", backgroundColor: isDarkMode ? "#450a0a" : "#fef2f2", border: `1px solid ${isDarkMode ? "#7f1d1d" : "#fecaca"}`, borderRadius: "8px", color: isDarkMode ? "#fca5a5" : "#b91c1c", fontSize: "0.83rem" }}>
              ไม่พบสถานที่ที่ค้นหา — ลองใช้คีย์เวิร์ดอื่น
            </div>
          )}

          {/* ── Categories ── */}
          <div className="cat-row">
            {categories.map((cat) => {
              const active = activeCategory === cat.id && !activeRoom;
              return (
                <button
                  key={cat.id}
                  className="cat-btn"
                  onClick={() => { setActiveCategory(cat.id); setActiveRoom(null); setNotFound(false); setSearchTerm(""); }}
                  style={{
                    backgroundColor: active ? (isDarkMode ? "#1e3a8a" : "#eff6ff") : "transparent",
                    border: `1px solid ${active ? t.accent : t.border}`,
                    color: active ? t.accent : t.text,
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  <span style={{ opacity: 0.8 }}>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* ── Map ── */}
          <div className="map-wrap" style={{ border: `1px solid ${t.border}`, backgroundColor: isDarkMode ? "#020617" : "#e2e8f0" }}>
            {isSettingLocation && (
              <div className="map-notice" style={{ backgroundColor: t.success }}>
                <IconPin /> คลิกบนแผนที่เพื่อระบุตำแหน่งของคุณ
              </div>
            )}

            <TransformWrapper initialScale={1} minScale={0.4} maxScale={5} centerOnInit>
              {({ zoomIn, zoomOut, resetTransform }) => (
                <>
                  {/* Zoom Controls */}
                  <div className="zoom-panel" style={{ backgroundColor: t.card, border: `1px solid ${t.border}` }}>
                    <button onClick={() => zoomIn()}       style={zoomBtnStyle(t)} title="Zoom in"><IconZoomIn /></button>
                    <div style={{ width: "1px", backgroundColor: t.border }}/>
                    <button onClick={() => zoomOut()}      style={zoomBtnStyle(t)} title="Zoom out"><IconZoomOut /></button>
                    <div style={{ width: "1px", backgroundColor: t.border }}/>
                    <button onClick={() => resetTransform()} style={zoomBtnStyle(t)} title="Reset"><IconReset /></button>
                  </div>

                  {/* 🗺 Legend — มุมซ้ายล่าง */}
                  <MapLegend isDarkMode={isDarkMode} t={t} />

                  <TransformComponent wrapperStyle={{ width: "100%", height: "100%", cursor: isSettingLocation ? "crosshair" : "grab" }}>
                    <div style={{ position: "relative", display: "inline-block", width: "100%" }} onClick={handleMapClick}>
                      <img
                        ref={imageRef}
                        src={mapImage}
                        alt="แผนที่คณะวิศวกรรมศาสตร์"
                        style={{ width: "100%", display: "block", userSelect: "none" }}
                        draggable={false}
                      />

                      {/* Route Line */}
                      {myLocation && destination && (
                        <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 45 }}>
                          <defs>
                            <filter id="glow">
                              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                            </filter>
                          </defs>
                          <line
                            x1={`${myLocation.x}%`} y1={`${myLocation.y}%`}
                            x2={`${destination.x}%`} y2={`${destination.y}%`}
                            stroke={isDarkMode ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.8)"}
                            strokeWidth="7"
                          />
                          <line
                            x1={`${myLocation.x}%`} y1={`${myLocation.y}%`}
                            x2={`${destination.x}%`} y2={`${destination.y}%`}
                            stroke={t.accent}
                            strokeWidth="3.5"
                            strokeDasharray="12 8"
                            strokeLinecap="round"
                            className="animated-route"
                            filter="url(#glow)"
                          />
                          <circle cx={`${myLocation.x}%`} cy={`${myLocation.y}%`} r="5" fill={t.success} stroke="white" strokeWidth="2"/>
                          <circle cx={`${destination.x}%`} cy={`${destination.y}%`} r="5" fill={t.accent} stroke="white" strokeWidth="2"/>
                        </svg>
                      )}

                      {/* My Location */}
                      {myLocation && (
                        <div style={{ position: "absolute", left: `${myLocation.x}%`, top: `${myLocation.y}%`, transform: "translate(-50%, -50%)", zIndex: 60, pointerEvents: "none" }}>
                          <div className="pulse-ring" style={{ "--ring-color": t.success }}/>
                          <div style={{ position: "relative", zIndex: 1 }}><MyLocationMarker /></div>
                          <div className="label-badge" style={{ backgroundColor: t.success, color: "white", marginTop: "4px" }}>คุณอยู่ที่นี่</div>
                        </div>
                      )}

                      {/* Pins */}
                      {visiblePins.map((loc) => (
                        <div
                          key={loc.id}
                          style={{ position: "absolute", left: `${loc.x}%`, top: `${loc.y}%`, transform: "translate(-50%, -100%)", zIndex: 50, pointerEvents: "none" }}
                          className="pin-drop"
                        >
                          <CategoryPinIcon category={loc.category}/>
                          <div className="label-badge" style={{ backgroundColor: isDarkMode ? "#1e293b" : "#0f172a", color: "white", marginTop: "3px" }}>
                            {loc.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  </TransformComponent>
                </>
              )}
            </TransformWrapper>
          </div>

          {/* ══ Distance Card ══ */}
          <DistanceCard
            myLocation={myLocation}
            destination={destination}
            isDarkMode={isDarkMode}
            t={t}
          />

          {/* Info chips */}
          {(activeRoom && destination) || (myLocation && destination) ? (
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" }}>
              {activeRoom && destination && !myLocation && (
                <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", borderRadius: "20px", backgroundColor: isDarkMode ? "#1e3a8a" : "#eff6ff", border: `1px solid ${t.accent}`, color: t.accent, fontSize: "0.8rem", fontWeight: 600 }}>
                  <IconPin /> {destination.name}
                </div>
              )}
              {activeRoom && !myLocation && (
                <div style={{ padding: "6px 12px", borderRadius: "20px", backgroundColor: isDarkMode ? "#1c1917" : "#fffbeb", border: `1px solid #d97706`, color: "#d97706", fontSize: "0.78rem" }}>
                  ระบุตำแหน่งของคุณเพื่อดูระยะทาง
                </div>
              )}
            </div>
          ) : null}

        </div>
      </main>

      {/* ── Global Styles ── */}
      <style>{`
        * { box-sizing: border-box; }

        .header-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 0 clamp(12px, 3vw, 24px);
          height: 56px; display: flex; align-items: center; justify-content: space-between;
        }
        .card {
          max-width: 1200px; margin: 0 auto;
          border-radius: 16px;
          padding: clamp(16px, 3vw, 28px);
        }

        /* Search */
        .search-row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 16px; }
        .search-input-group { flex: 1; min-width: 240px; height: 44px; display: flex; align-items: center; border-radius: 10px; overflow: hidden; transition: border-color 0.2s; }
        .pin-btn { height: 44px; padding: 0 16px; border-radius: 10px; cursor: pointer; font-size: 0.88rem; font-weight: 600; display: flex; align-items: center; gap: 6px; transition: all 0.2s; white-space: nowrap; font-family: inherit; }
        .pin-btn:hover { opacity: 0.85; }

        /* Categories */
        .cat-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; overflow-x: auto; padding-bottom: 2px; }
        .cat-btn { display: flex; align-items: center; gap: 5px; padding: 6px 14px; border-radius: 20px; cursor: pointer; font-size: 0.84rem; transition: all 0.18s; white-space: nowrap; font-family: inherit; }
        .cat-btn:hover { opacity: 0.85; }

        /* Map */
        .map-wrap { position: relative; border-radius: 12px; overflow: hidden; height: clamp(340px, 58vh, 680px); }

        /* Zoom */
        .zoom-panel { position: absolute; bottom: 16px; right: 16px; z-index: 100; display: flex; flex-direction: column; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.15); }

        /* Legend */
        .legend-panel {
          position: absolute; bottom: 16px; left: 16px; z-index: 100;
          border-radius: 10px; padding: 10px 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          min-width: 130px;
        }

        /* Notice */
        .map-notice { position: absolute; top: 12px; left: 50%; transform: translateX(-50%); z-index: 150; color: white; padding: 7px 16px; border-radius: 20px; font-size: 0.83rem; font-weight: 600; pointer-events: none; display: flex; align-items: center; gap: 6px; white-space: nowrap; box-shadow: 0 4px 12px rgba(0,0,0,0.25); }

        /* Distance Card */
        .distance-card {
          margin-top: 14px;
          padding: 14px 18px;
          border-radius: 12px;
          animation: fadeSlideUp 0.3s ease;
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .progress-fill { transition: width 0.6s cubic-bezier(0.34,1.56,0.64,1); }

        /* Labels */
        .label-badge { position: absolute; left: 50%; transform: translateX(-50%); padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; white-space: nowrap; box-shadow: 0 2px 6px rgba(0,0,0,0.25); pointer-events: none; }

        /* Pins */
        @keyframes pinDrop { 0% { transform: translate(-50%, -160%); opacity: 0; } 60% { transform: translate(-50%, -95%); } 80% { transform: translate(-50%, -105%); } 100% { transform: translate(-50%, -100%); opacity: 1; } }
        .pin-drop { animation: pinDrop 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards; }

        /* Pulse */
        .pulse-ring { position: absolute; top: 50%; left: 50%; width: 38px; height: 38px; border-radius: 50%; background-color: var(--ring-color, #10b981); opacity: 0.25; transform: translate(-50%, -50%); animation: pulseRing 1.8s ease-out infinite; pointer-events: none; }
        @keyframes pulseRing { 0% { transform: translate(-50%,-50%) scale(0.7); opacity: 0.4; } 100% { transform: translate(-50%,-50%) scale(2.2); opacity: 0; } }

        /* Route */
        .animated-route { animation: dashMove 1.2s linear infinite; }
        @keyframes dashMove { to { stroke-dashoffset: -20; } }

        /* ── Mobile ≤ 480px ── */
        @media (max-width: 480px) {
          .card { border-radius: 12px; }
          .search-input-group { min-width: 100%; }
          .search-row { flex-direction: column; align-items: stretch; }
          .pin-btn { width: 100%; justify-content: center; }
          .cat-row { flex-wrap: nowrap; }
          .cat-btn { font-size: 0.78rem; padding: 5px 11px; }
          .map-wrap { height: clamp(300px, 52vh, 420px); }
          .zoom-panel { bottom: 10px; right: 10px; }
          .legend-panel { bottom: 10px; left: 10px; min-width: 110px; padding: 8px 10px; }
          .label-badge { font-size: 10px; }
          .distance-card { padding: 12px 14px; }
        }

        /* ── Tablet 481–768px ── */
        @media (min-width: 481px) and (max-width: 768px) {
          .search-row { flex-wrap: wrap; }
          .search-input-group { min-width: 200px; }
          .map-wrap { height: clamp(320px, 55vh, 520px); }
        }
      `}</style>
    </div>
  );
};

const zoomBtnStyle = (t) => ({
  width: "38px", height: "38px", background: "none", border: "none",
  cursor: "pointer", color: t.text, display: "flex", alignItems: "center",
  justifyContent: "center", transition: "background 0.15s",
});

export default MapPage;