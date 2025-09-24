export default function HomePage() {
  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1 style={{ fontSize: "40px", color: "#4B0082" }}>☢️ Chernobyl Disaster</h1>
      <p style={{ fontSize: "18px", marginTop: "15px" }}>
        Learn about the catastrophic Chernobyl nuclear disaster of 1986, its causes, effects, and lessons for humanity.
      </p>

      {/* Gallery Section */}
      <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginTop: "25px", flexWrap: "wrap" }}>
        <img src="https://images.unsplash.com/photo-1598806602012-2c9d8c82799b" alt="Chernobyl 1" style={{ width: "250px", borderRadius: "8px" }} />
        <img src="https://images.unsplash.com/photo-1598806602012-2c9d8c82799b" alt="Chernobyl 2" style={{ width: "250px", borderRadius: "8px" }} />
        <img src="https://images.unsplash.com/photo-1598806602012-2c9d8c82799b" alt="Chernobyl 3" style={{ width: "250px", borderRadius: "8px" }} />
      </div>
    </div>
  );
}
