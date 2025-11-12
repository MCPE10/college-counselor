export default function HomePage() {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "url('/campus.jpg') center/cover fixed",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "white",
          padding: 24,
        }}
      >
        <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 16 }}>Welcome to College Counselor</h1>
        <p style={{ fontSize: 20, maxWidth: 700, color: "#E5E7EB" }}>
          Get expert, AI-powered advice on college applications, essays, and interviews.
        </p>
        <a
          href="/counselor"
          style={{
            marginTop: 40,
            background: "#2563EB",
            color: "white",
            padding: "14px 32px",
            borderRadius: 10,
            fontSize: 18,
            textDecoration: "none",
            boxShadow: "0 4px 12px rgba(37,99,235,0.4)",
          }}
        >
          Start Chatting →
        </a>
      </div>
    );
  }
  