import { Link } from "react-router";

function LibraryHeader() {
  const libraryHeader = "LIBRARY MANAGEMENT SYSTEM";

  return (
    <header
      style={{
        backgroundColor: "#1e293b",
        color: "#ffffff",
        padding: "16px 24px",
        textAlign: "center",
      }}
    >
      <h1 style={{ margin: "0 0 6px 0" }}>{libraryHeader}</h1>
      <p style={{ margin: "0 0 12px 0", color: "#cbd5e1" }}>
        Welcome to the Library Management System
      </p>

      <nav style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <Link to="/main" style={{ color: "#38bdf8", fontWeight: "bold", textDecoration: "none" }}>
          DASHBOARD
        </Link>
        <Link to="/" style={{ color: "#38bdf8", fontWeight: "bold", textDecoration: "none" }}>
          LOGIN
        </Link>
        <Link to="/Office" style={{ color: "#38bdf8", fontWeight: "bold", textDecoration: "none" }}>
          OFFICE
        </Link>
      </nav>
    </header>
  );
}

export default LibraryHeader;