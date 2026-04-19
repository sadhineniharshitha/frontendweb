import React, { useState } from "react";

function Dashboard() {
  const [filter, setFilter] = useState("All");

  const tableData = [
    { name: "Alice", corporate: "Corp A", duration: "30 min", status: "Login" },
    { name: "Bob", corporate: "Corp B", duration: "45 min", status: "Idle" },
    { name: "Charlie", corporate: "Corp C", duration: "20 min", status: "On Call" },
    { name: "David", corporate: "Corp D", duration: "15 min", status: "Break" },
    { name: "Eva", corporate: "Corp E", duration: "50 min", status: "Login" },
    { name: "Frank", corporate: "Corp F", duration: "10 min", status: "On Call" },
    { name: "Grace", corporate: "Corp G", duration: "25 min", status: "Idle" },
    { name: "Henry", corporate: "Corp H", duration: "35 min", status: "Break" },
  ];

  const callWaitData = [
    { name: "Ivy", number: "9876543210", status: "On Call" },
    { name: "Jack", number: "9123456780", status: "Idle" },
    { name: "Kelly", number: "9988776655", status: "Login" },
    { name: "Leo", number: "8899776655", status: "Break" },
  ];

  const statusConfig = {
    Login:    { bg: "#EAF3DE", text: "#27500A", border: "#C0DD97", activeBorder: "#3B6D11", dot: "#639922" },
    "On Call":{ bg: "#E6F1FB", text: "#0C447C", border: "#B5D4F4", activeBorder: "#185FA5", dot: "#378ADD" },
    Break:    { bg: "#FAEEDA", text: "#633806", border: "#FAC775", activeBorder: "#854F0B", dot: "#BA7517" },
    Idle:     { bg: "#FCEBEB", text: "#791F1F", border: "#F7C1C1", activeBorder: "#A32D2D", dot: "#E24B4A" },
  };

  const allBtnStyle = (isActive) => ({
    display: "flex", alignItems: "center", gap: 10,
    padding: "10px 16px", borderRadius: 8, cursor: "pointer",
    fontSize: 14, fontWeight: 500, width: 140, border: "1.5px solid",
    background: isActive ? "#f0f0f0" : "#fafafa",
    color: "#555",
    borderColor: isActive ? "#999" : "#ddd",
    boxShadow: isActive ? "0 0 0 2px #ddd" : "none",
    transition: "all 0.15s",
  });

  const btnStyle = (status, isActive) => {
    const c = statusConfig[status];
    return {
      display: "flex", alignItems: "center", gap: 10,
      padding: "10px 16px", borderRadius: 8, cursor: "pointer",
      fontSize: 14, fontWeight: 500, width: 140, border: "1.5px solid",
      background: c.bg, color: c.text,
      borderColor: isActive ? c.activeBorder : c.border,
      boxShadow: isActive ? `0 0 0 2px ${c.border}` : "none",
      transition: "all 0.15s",
    };
  };

  const badgeStyle = (status) => {
    const c = statusConfig[status];
    return {
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 9px", borderRadius: 99,
      fontSize: 11, fontWeight: 500,
      background: c.bg, color: c.text,
    };
  };

  const dotStyle = (color, size = 8) => ({
    width: size, height: size, borderRadius: "50%", background: color, flexShrink: 0,
  });

  const counts = Object.keys(statusConfig).reduce((acc, s) => {
    acc[s] = tableData.filter((r) => r.status === s).length;
    return acc;
  }, {});

  const filtered = filter === "All" ? tableData : tableData.filter((r) => r.status === filter);

  return (
    <div style={{ fontFamily: "Segoe UI, Arial", background: "#f4f6f9", minHeight: "100vh", padding: 24 }}>
      <h1 style={{ textAlign: "center", fontSize: 20, fontWeight: 600, color: "#1a1a2e", marginBottom: 24 }}>
        Agent Status Dashboard
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 24, alignItems: "start" }}>

        {/* Filter Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button style={allBtnStyle(filter === "All")} onClick={() => setFilter("All")}>
            <span style={dotStyle("#aaa")} />
            All agents
          </button>
          {Object.keys(statusConfig).map((s) => (
            <button key={s} style={btnStyle(s, filter === s)} onClick={() => setFilter(s)}>
              <span style={dotStyle(statusConfig[s].dot)} />
              {s}
            </button>
          ))}

          {/* Summary pills */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 10 }}>
            {Object.keys(statusConfig).map((s) => (
              <div key={s} style={{ ...badgeStyle(s), justifyContent: "center", padding: "4px 10px" }}>
                {s}: {counts[s]}
              </div>
            ))}
          </div>
        </div>

        {/* Corporate Table */}
        <div>
          <p style={{ fontSize: 11, fontWeight: 500, color: "#888", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 10 }}>
            Corporate Agents
          </p>
          <div style={{ border: "0.5px solid #dde1e7", borderRadius: 12, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "#f0f2f5" }}>
                  {["Name", "Corporate", "Duration", "Status"].map((h) => (
                    <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 500, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", color: "#888", borderBottom: "0.5px solid #dde1e7" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((row, i) => (
                  <tr key={i} style={{ borderBottom: i < filtered.length - 1 ? "0.5px solid #dde1e7" : "none" }}>
                    <td style={{ padding: "10px 14px", color: "#1a1a2e", fontWeight: 500 }}>{row.name}</td>
                    <td style={{ padding: "10px 14px", color: "#666" }}>{row.corporate}</td>
                    <td style={{ padding: "10px 14px", color: "#666", fontFamily: "monospace" }}>{row.duration}</td>
                    <td style={{ padding: "10px 14px" }}>
                      <span style={badgeStyle(row.status)}>
                        <span style={dotStyle(statusConfig[row.status].dot, 6)} />
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Call Queue */}
        <div style={{ minWidth: 200 }}>
          <p style={{ fontSize: 11, fontWeight: 500, color: "#888", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 10 }}>
            Call Queue
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {callWaitData.map((item, i) => (
              <div key={i} style={{ background: "#fff", border: "0.5px solid #dde1e7", borderRadius: 12, padding: "12px 14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 500, color: "#1a1a2e" }}>{item.name}</span>
                  <span style={badgeStyle(item.status)}>
                    <span style={dotStyle(statusConfig[item.status].dot, 6)} />
                    {item.status}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: "#888", fontFamily: "monospace" }}>{item.number}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;