import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Chernobyl Disaster Awareness",
  description: "Learn about the Chernobyl disaster, its causes, effects, and lessons",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ background: "#4B0082", padding: "15px", color: "white" }}>
          <nav style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
            <Link href="/">Home</Link>
            <Link href="/history">History</Link>
            <Link href="/causes">Causes</Link>
            <Link href="/effects">Effects</Link>
            <Link href="/lessons">Lessons</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer style={{ background: "#2C003E", color: "white", padding: "15px", textAlign: "center" }}>
          ☢️ Chernobyl Disaster Awareness © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
