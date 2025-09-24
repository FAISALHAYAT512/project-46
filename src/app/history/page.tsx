export default function HistoryPage() {
  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ color: "#800080" }}>📜 History of the Chernobyl Disaster</h1>
      <p style={{ marginTop: "15px", fontSize: "18px" }}>
        The Chernobyl disaster occurred on April 26, 1986, at the Chernobyl Nuclear Power Plant in Ukraine. It was the worst nuclear accident in history, releasing massive radiation.
      </p>

      {/* History Gallery */}
      <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginTop: "20px", flexWrap: "wrap" }}>
        <img src="https://images.unsplash.com/photo-1598806602012-2c9d8c82799b" alt="Chernobyl Reactor" style={{ width: "250px", borderRadius: "8px" }} />
        <img src="https://images.unsplash.com/photo-1598806602012-2c9d8c82799b" alt="Chernobyl Area" style={{ width: "250px", borderRadius: "8px" }} />
      </div>
    </div>
  );
}
