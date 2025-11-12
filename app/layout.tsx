import "./globals.css";
import Link from "next/link";

export const metadata = { title: "College Counselor", description: "AI College Counseling Assistant" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Top Navigation */}
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "left",
            padding: "16px 32px",
            background: "rgba(15,23,42,0.9)",
            borderBottom: "1px solid #374151",
            position: "fixed",
            width: "100%",
            top: 0,
            zIndex: 100,
            height:50
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              maxWidth: "1200px",
              margin: "0 auto",
            }}
          >
            <h1 style={{ marginLeft:-70,color: "#fff", fontSize: 20, fontWeight: 600, margin: 0 }}>
              College Counselor
            </h1>
            <div style={{ display: "flex", gap: 20, flexShrink: 0 }}>
              <Link href="/" style={{ color: "#93C5FD", textDecoration: "none", fontSize: 16 }}>
                Home
              </Link>
              <Link href="/counselor" style={{ color: "#93C5FD", textDecoration: "none", fontSize: 16 }}>
                Counselor
              </Link>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main style={{ paddingTop: 80 }}>{children}</main>
      </body>
    </html>
  );
}
