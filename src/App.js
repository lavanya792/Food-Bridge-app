import React, { useState, useEffect } from "react";

const API_BASE =
  "https://foodapp-lavanya123-edbwb2che2bdh7hc.southeastasia-01.azurewebsites.net/api";

const CATEGORIES = ["Cooked Meal", "Raw Groceries", "Packaged Food", "Beverages", "Bakery", "Fruits & Veg", "Other"];
const PRIORITIES = ["Low", "Medium", "High", "Urgent"];

const STATUS_META = {
  Pending: { color: "#b45309", bg: "#fef3c7", dot: "#f59e0b" },
  Accepted: { color: "#065f46", bg: "#d1fae5", dot: "#10b981" },
  "In Transit": { color: "#1e40af", bg: "#dbeafe", dot: "#3b82f6" },
  Completed: { color: "#4338ca", bg: "#e0e7ff", dot: "#6366f1" },
  Rejected: { color: "#991b1b", bg: "#fee2e2", dot: "#ef4444" },
};

const PRIORITY_META = {
  Low: { color: "#475569", bg: "#f1f5f9" },
  Medium: { color: "#92400e", bg: "#fef3c7" },
  High: { color: "#9a3412", bg: "#ffedd5" },
  Urgent: { color: "#991b1b", bg: "#fee2e2" },
};

/* ── Toast ─────────────────────────────────────────────────────────────── */
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);
  return (
    <div style={{
      position: "fixed", top: 24, right: 24, zIndex: 9999,
      background: type === "success" ? "#052e16" : "#450a0a",
      color: "#fff", borderRadius: 12, padding: "13px 22px",
      fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14,
      boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
      display: "flex", alignItems: "center", gap: 10,
      animation: "toastIn 0.35s cubic-bezier(.22,1,.36,1)",
    }}>
      <span style={{ fontSize: 16 }}>{type === "success" ? "✓" : "⚠"}</span>
      {message}
      <button onClick={onClose} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: 18, marginLeft: 8, opacity: 0.6 }}>×</button>
    </div>
  );
}

/* ── Role Select Screen ─────────────────────────────────────────────────── */
function RoleSelect({ onSelect }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 40%, #f0f9ff 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif", padding: 24,
    }}>
      {/* Decorative blobs */}
      <div style={{ position: "fixed", top: -80, right: -80, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,0.12), transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: -80, left: -80, width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.10), transparent 70%)", pointerEvents: "none" }} />

      <div style={{ marginBottom: 52, textAlign: "center", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 20 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg, #10b981, #059669)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌿</div>
          <span style={{ fontFamily: "'Fraunces', serif", fontSize: 20, fontWeight: 900, color: "#065f46", letterSpacing: -0.5 }}>FoodBridge</span>
        </div>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 44, color: "#0f172a", fontWeight: 900, lineHeight: 1.1, margin: "0 0 14px" }}>
          How can we<br />help today?
        </h1>
        <p style={{ color: "#64748b", fontSize: 15, margin: 0 }}>Select your role to get started</p>
      </div>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
        <RoleCard
          icon="🙋"
          title="I Need Food"
          subtitle="Submit a food request for yourself or your community"
          accent="#10b981"
          accentBg="#d1fae5"
          onClick={() => onSelect("requester")}
        />
        <RoleCard
          icon="🏢"
          title="NGO / Accepter"
          subtitle="Review and manage incoming food requests from the community"
          accent="#6366f1"
          accentBg="#e0e7ff"
          onClick={() => onSelect("ngo")}
        />
      </div>
    </div>
  );
}

function RoleCard({ icon, title, subtitle, accent, accentBg, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? "#fff" : "#ffffffcc",
        border: `2px solid ${hover ? accent : "#e2e8f0"}`,
        borderRadius: 22, padding: "36px 32px", width: 280, cursor: "pointer",
        transition: "all 0.25s",
        transform: hover ? "translateY(-5px)" : "none",
        boxShadow: hover ? `0 20px 48px rgba(0,0,0,0.10), 0 0 0 4px ${accentBg}` : "0 2px 12px rgba(0,0,0,0.06)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div style={{ width: 52, height: 52, borderRadius: 14, background: accentBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, marginBottom: 18 }}>{icon}</div>
      <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 22, color: "#0f172a", margin: "0 0 8px", fontWeight: 800 }}>{title}</h2>
      <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{subtitle}</p>
      <div style={{ marginTop: 22, display: "inline-flex", alignItems: "center", gap: 6, color: accent, fontWeight: 700, fontSize: 13 }}>
        Get Started <span style={{ fontSize: 16 }}>→</span>
      </div>
    </div>
  );
}

/* ── REQUESTER PORTAL ───────────────────────────────────────────────────── */
function RequesterPortal({ onBack }) {
  const [tab, setTab] = useState("submit");
  const [form, setForm] = useState({
    name: "", location: "", quantity: "",
    category: "", priority: "Medium",
    notes: "", contactName: "", contactPhone: "",
  });
  const [requests, setRequests] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ FIXED: Correct response parsing matching backend shape
  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/getFood`);
      if (!res.ok) throw new Error("Server error");
      const d = await res.json();
      if (!d.success) throw new Error("API failed");
      setRequests(d.data);
    } catch (err) {
      console.error(err);
      setToast({ message: "Could not load requests", type: "error" });
    }
    setLoading(false);
  };

  useEffect(() => { fetchRequests(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.location.trim() || !form.quantity) {
      setToast({ message: "Food name, location and quantity are required", type: "error" });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/addFood`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, status: "Pending", createdAt: new Date().toISOString() }),
      });
      const d = await res.json();
      if (res.ok) {
        setToast({ message: "Request submitted successfully!", type: "success" });
        setForm({ name: "", location: "", quantity: "", category: "", priority: "Medium", notes: "", contactName: "", contactPhone: "" });
        fetchRequests();
        setTab("track");
      } else {
        setToast({ message: d.message || "Error submitting", type: "error" });
      }
    } catch {
      setToast({ message: "Server unreachable", type: "error" });
    }
    setSubmitting(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'DM Sans', sans-serif" }}>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      {/* Header */}
      <header style={{
        background: "#fff", borderBottom: "1px solid #e2e8f0",
        padding: "0 32px", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 50,
        boxShadow: "0 1px 0 #e2e8f0",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <button onClick={onBack} style={{ background: "#f1f5f9", border: "none", borderRadius: 8, padding: "6px 14px", cursor: "pointer", color: "#64748b", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13 }}>
            ← Back
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: "linear-gradient(135deg, #10b981, #059669)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>🌿</div>
            <span style={{ fontFamily: "'Fraunces', serif", fontSize: 17, fontWeight: 800, color: "#0f172a" }}>FoodBridge</span>
            <span style={{ fontSize: 10, color: "#065f46", background: "#d1fae5", borderRadius: 6, padding: "2px 8px", fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase" }}>Requester</span>
          </div>
        </div>
        <nav style={{ display: "flex", gap: 4 }}>
          {[["submit", "Submit Request"], ["track", "My Requests"]].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{
              background: tab === id ? "#0f172a" : "transparent",
              color: tab === id ? "#fff" : "#64748b",
              border: "none", borderRadius: 10, padding: "8px 18px",
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600, fontSize: 13, transition: "all 0.2s",
            }}>{label}</button>
          ))}
        </nav>
      </header>

      <main style={{ maxWidth: 780, margin: "0 auto", padding: "40px 24px", animation: "fadeUp 0.4s ease" }}>

        {/* SUBMIT TAB */}
        {tab === "submit" && (
          <>
            <div style={{ marginBottom: 32 }}>
              <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 30, color: "#0f172a", margin: "0 0 6px", fontWeight: 800 }}>
                Submit a Food Request
              </h1>
              <p style={{ color: "#64748b", fontSize: 15, margin: 0 }}>
                Tell us what you need. Our partner NGOs will review and respond.
              </p>
            </div>

            <div style={{ background: "#fff", borderRadius: 20, border: "1px solid #e2e8f0", padding: 36, boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}>
              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

                  <div style={{ gridColumn: "1/-1" }}>
                    <FieldLabel>Food Name *</FieldLabel>
                    <LightInput placeholder="e.g. Cooked rice for 5 people" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} />
                  </div>

                  <div>
                    <FieldLabel>Delivery Location *</FieldLabel>
                    <LightInput placeholder="Address or landmark" value={form.location} onChange={v => setForm(f => ({ ...f, location: v }))} />
                  </div>

                  <div>
                    <FieldLabel>Quantity *</FieldLabel>
                    <LightInput type="number" placeholder="No. of servings / kg" value={form.quantity} onChange={v => setForm(f => ({ ...f, quantity: v }))} />
                  </div>

                  <div>
                    <FieldLabel>Category</FieldLabel>
                    <LightSelect value={form.category} onChange={v => setForm(f => ({ ...f, category: v }))} options={["", ...CATEGORIES]} placeholder="Select category" />
                  </div>

                  <div>
                    <FieldLabel>Urgency Level</FieldLabel>
                    <LightSelect value={form.priority} onChange={v => setForm(f => ({ ...f, priority: v }))} options={PRIORITIES} />
                  </div>

                  <div>
                    <FieldLabel>Your Name</FieldLabel>
                    <LightInput placeholder="Full name" value={form.contactName} onChange={v => setForm(f => ({ ...f, contactName: v }))} />
                  </div>

                  <div>
                    <FieldLabel>Phone Number</FieldLabel>
                    <LightInput placeholder="+91 XXXXX XXXXX" value={form.contactPhone} onChange={v => setForm(f => ({ ...f, contactPhone: v }))} />
                  </div>

                  <div style={{ gridColumn: "1/-1" }}>
                    <FieldLabel>Additional Notes</FieldLabel>
                    <textarea
                      placeholder="Dietary restrictions, preferred pickup time, special needs..."
                      value={form.notes}
                      onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                      rows={3}
                      style={lightTextareaStyle}
                    />
                  </div>
                </div>

                <button type="submit" disabled={submitting} style={{
                  marginTop: 24, width: "100%",
                  background: submitting ? "#94a3b8" : "linear-gradient(135deg, #0f172a, #1e293b)",
                  color: "#fff", border: "none", borderRadius: 14,
                  padding: "15px", fontSize: 15, fontWeight: 700,
                  cursor: submitting ? "not-allowed" : "pointer",
                  fontFamily: "'DM Sans', sans-serif", transition: "opacity 0.2s",
                  boxShadow: submitting ? "none" : "0 4px 14px rgba(15,23,42,0.25)",
                }}>
                  {submitting ? "Submitting..." : "Submit Request →"}
                </button>
              </form>
            </div>
          </>
        )}

        {/* TRACK TAB */}
        {tab === "track" && (
          <>
            <div style={{ marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div>
                <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 30, color: "#0f172a", margin: "0 0 6px", fontWeight: 800 }}>
                  My Requests
                </h1>
                <p style={{ color: "#64748b", fontSize: 15, margin: 0 }}>
                  Track the status of your submitted food requests.
                </p>
              </div>
              <button onClick={fetchRequests} style={{
                background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10,
                padding: "8px 16px", cursor: "pointer", color: "#64748b",
                fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13,
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              }}>↻ Refresh</button>
            </div>

            {loading ? (
              <div style={{ textAlign: "center", padding: "60px 0" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", border: "3px solid #e2e8f0", borderTopColor: "#10b981", margin: "0 auto 16px", animation: "spin 0.8s linear infinite" }} />
                <p style={{ color: "#94a3b8", fontSize: 14 }}>Fetching data from server...</p>
              </div>
            ) : requests.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 0", background: "#fff", borderRadius: 20, border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
                <p style={{ fontFamily: "'Fraunces', serif", fontSize: 20, color: "#94a3b8", marginBottom: 16 }}>No requests submitted yet.</p>
                <button onClick={() => setTab("submit")} style={{ background: "#0f172a", color: "#fff", border: "none", borderRadius: 12, padding: "12px 28px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14 }}>
                  Submit a Request →
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[...requests].map((item, i) => (
                  <RequesterCard key={item.id} item={item} index={i} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

function RequesterCard({ item, index }) {
  const s = STATUS_META[item.status] || STATUS_META.Pending;
  const p = PRIORITY_META[item.priority] || PRIORITY_META.Medium;
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), index * 60); return () => clearTimeout(t); }, [index]);

  return (
    <div style={{
      background: "#fff", borderRadius: 16, border: "1px solid #e2e8f0",
      padding: "20px 24px",
      opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(16px)",
      transition: "all 0.4s", boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Fraunces', serif", fontSize: 17, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>
            {item.name}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <LightTag text={`📍 ${item.location}`} />
            <LightTag text={`Qty: ${item.quantity}`} />
            {item.category && <LightTag text={item.category} />}
            <span style={{ fontSize: 12, fontWeight: 700, borderRadius: 8, padding: "3px 10px", background: p.bg, color: p.color }}>{item.priority}</span>
          </div>
          {item.notes && (
            <p style={{ marginTop: 8, fontSize: 13, color: "#94a3b8", fontStyle: "italic", margin: "8px 0 0" }}>"{item.notes}"</p>
          )}
          {item.ngoNote && (
            <div style={{ marginTop: 12, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#166534" }}>
              <strong>NGO Note:</strong> {item.ngoNote}
            </div>
          )}
        </div>
        <div style={{ textAlign: "right" }}>
          <span style={{ fontSize: 12, fontWeight: 700, borderRadius: 8, padding: "5px 12px", background: s.bg, color: s.color, display: "inline-flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot, display: "inline-block" }} />
            {item.status}
          </span>
          <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 6 }}>
            {item.createdAt ? new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── NGO PORTAL ─────────────────────────────────────────────────────────── */
function NGOPortal({ onBack }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  // ✅ FIXED: Correct response parsing matching backend shape
  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/getFood`);
      if (!res.ok) throw new Error("Server error");
      const d = await res.json();
      if (!d.success) throw new Error("API failed");
      setRequests(d.data);
    } catch (err) {
      console.error(err);
      setToast({ message: "Failed to load requests", type: "error" });
    }
    setLoading(false);
  };

  useEffect(() => { fetchRequests(); }, []);

  const updateStatus = async (id, status, ngoNote = "") => {
    try {
      const res = await fetch(`${API_BASE}/updateFood/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, ngoNote }),
      });
      if (res.ok || res.status) {
        setRequests(prev => prev.map(r => r.id === id ? { ...r, status, ngoNote } : r));
        setToast({ message: `Marked as ${status}`, type: "success" });
        setSelected(null);
      }
    } catch {
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status, ngoNote } : r));
      setToast({ message: `Marked as ${status}`, type: "success" });
      setSelected(null);
    }
  };

  const deleteRequest = async (id) => {
    try {
      await fetch(`${API_BASE}/deleteFood/${id}`, { method: "DELETE" });
    } catch { }
    setRequests(prev => prev.filter(r => r.id !== id));
    setToast({ message: "Request deleted", type: "success" });
  };

  const allStatuses = ["All", "Pending", "Accepted", "In Transit", "Completed", "Rejected"];

  const counts = allStatuses.reduce((acc, s) => {
    acc[s] = s === "All" ? requests.length : requests.filter(r => r.status === s).length;
    return acc;
  }, {});

  const filtered = requests.filter(r => {
    const matchStatus = filter === "All" || r.status === filter;
    const matchSearch = !search ||
      r.name?.toLowerCase().includes(search.toLowerCase()) ||
      r.location?.toLowerCase().includes(search.toLowerCase()) ||
      r.contactName?.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'DM Sans', sans-serif", display: "flex" }}>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      {selected && <ActionModal item={selected} onClose={() => setSelected(null)} onUpdate={updateStatus} />}

      {/* Sidebar */}
      <aside style={{
        width: 240, background: "#fff",
        borderRight: "1px solid #e2e8f0",
        padding: "0 0 24px",
        display: "flex", flexDirection: "column",
        position: "sticky", top: 0, height: "100vh",
        flexShrink: 0,
        boxShadow: "1px 0 0 #e2e8f0",
      }}>
        <div style={{ padding: "20px 20px 18px", borderBottom: "1px solid #e2e8f0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: "linear-gradient(135deg, #6366f1, #4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>🏢</div>
            <span style={{ fontFamily: "'Fraunces', serif", fontSize: 16, color: "#0f172a", fontWeight: 800 }}>FoodBridge</span>
          </div>
          <div style={{ fontSize: 10, color: "#6366f1", letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, paddingLeft: 36 }}>NGO Dashboard</div>
        </div>

        <nav style={{ padding: "16px 10px", flex: 1, overflowY: "auto" }}>
          <div style={{ fontSize: 10, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 2, padding: "0 10px", marginBottom: 8, fontWeight: 700 }}>Filter by Status</div>
          {allStatuses.map(s => {
            const meta = STATUS_META[s];
            return (
              <button key={s} onClick={() => setFilter(s)} style={{
                width: "100%", textAlign: "left",
                background: filter === s ? "#f8fafc" : "transparent",
                border: filter === s ? "1px solid #e2e8f0" : "1px solid transparent",
                borderRadius: 10, padding: "9px 12px",
                cursor: "pointer",
                color: filter === s ? "#0f172a" : "#64748b",
                fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13,
                display: "flex", justifyContent: "space-between", alignItems: "center",
                transition: "all 0.15s", marginBottom: 2,
              }}>
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {meta && <span style={{ width: 7, height: 7, borderRadius: "50%", background: meta.dot, display: "inline-block" }} />}
                  {!meta && <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#94a3b8", display: "inline-block" }} />}
                  {s}
                </span>
                <span style={{
                  fontSize: 11, borderRadius: 6, padding: "2px 7px",
                  background: filter === s ? "#e2e8f0" : "#f1f5f9",
                  color: "#64748b", fontWeight: 700,
                }}>{counts[s]}</span>
              </button>
            );
          })}
        </nav>

        <div style={{ padding: "0 10px" }}>
          <button onClick={onBack} style={{
            width: "100%", background: "#f8fafc", border: "1px solid #e2e8f0",
            borderRadius: 10, padding: "10px 14px", cursor: "pointer",
            color: "#64748b", fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600, fontSize: 13, textAlign: "left",
          }}>← Exit Portal</button>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
        {/* Topbar */}
        <header style={{
          background: "#fff", borderBottom: "1px solid #e2e8f0",
          padding: "0 32px", height: 64,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          position: "sticky", top: 0, zIndex: 40,
          boxShadow: "0 1px 0 #e2e8f0",
        }}>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 19, color: "#0f172a", margin: 0, fontWeight: 800 }}>
            {filter} Requests{" "}
            <span style={{ color: "#94a3b8", fontWeight: 400, fontSize: 14 }}>({filtered.length})</span>
          </h2>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ position: "relative" }}>
              <input
                placeholder="Search by name, location..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  background: "#f8fafc", border: "1px solid #e2e8f0",
                  borderRadius: 10, padding: "8px 16px", color: "#0f172a",
                  fontFamily: "'DM Sans', sans-serif", fontSize: 14, width: 240, outline: "none",
                }}
              />
            </div>
            <button onClick={fetchRequests} style={{
              background: "#f8fafc", border: "1px solid #e2e8f0",
              borderRadius: 10, padding: "8px 16px", cursor: "pointer",
              color: "#64748b", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13,
            }}>↻ Refresh</button>
          </div>
        </header>

        <div style={{ padding: "28px 32px" }}>
          {/* Stats row */}
          <div style={{ display: "flex", gap: 14, marginBottom: 28, flexWrap: "wrap" }}>
            {[
              { label: "Total", value: counts["All"], color: "#6366f1", bg: "#eef2ff" },
              { label: "Pending", value: counts["Pending"], color: "#b45309", bg: "#fef3c7" },
              { label: "Accepted", value: counts["Accepted"], color: "#065f46", bg: "#d1fae5" },
              { label: "Completed", value: counts["Completed"], color: "#4338ca", bg: "#e0e7ff" },
            ].map(s => (
              <div key={s.label} style={{
                background: "#fff", borderRadius: 16, padding: "18px 22px",
                flex: 1, minWidth: 120, border: "1px solid #e2e8f0",
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: s.color, fontFamily: "'Fraunces', serif" }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginTop: 4, fontWeight: 700 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* List */}
          {loading ? (
            <div style={{ textAlign: "center", padding: "60px 0" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", border: "3px solid #e2e8f0", borderTopColor: "#6366f1", margin: "0 auto 16px", animation: "spin 0.8s linear infinite" }} />
              <p style={{ color: "#94a3b8", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>Fetching data from server...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", background: "#fff", borderRadius: 20, border: "1px solid #e2e8f0" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
              <p style={{ fontFamily: "'Fraunces', serif", fontSize: 20, color: "#94a3b8" }}>No requests found</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.map((item, i) => (
                <NGOCard key={item.id} item={item} index={i}
                  onAction={() => setSelected(item)}
                  onDelete={() => deleteRequest(item.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function NGOCard({ item, index, onAction, onDelete }) {
  const s = STATUS_META[item.status] || STATUS_META.Pending;
  const p = PRIORITY_META[item.priority] || PRIORITY_META.Medium;
  const [vis, setVis] = useState(false);
  const [hover, setHover] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), index * 50); return () => clearTimeout(t); }, [index]);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? "#fefefe" : "#fff",
        borderRadius: 14, border: `1px solid ${hover ? "#cbd5e1" : "#e2e8f0"}`,
        padding: "18px 22px",
        opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(10px)",
        transition: "all 0.35s",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        gap: 16, flexWrap: "wrap",
        boxShadow: hover ? "0 4px 16px rgba(0,0,0,0.06)" : "0 1px 4px rgba(0,0,0,0.03)",
      }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'Fraunces', serif", fontSize: 16, fontWeight: 700, color: "#0f172a" }}>{item.name}</span>
          <span style={{ fontSize: 11, fontWeight: 700, borderRadius: 6, padding: "2px 8px", background: p.bg, color: p.color }}>{item.priority}</span>
        </div>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 6 }}>
          <LightTag text={`📍 ${item.location}`} />
          <LightTag text={`Qty: ${item.quantity}`} />
          {item.category && <LightTag text={item.category} />}
          {item.contactName && <LightTag text={`👤 ${item.contactName}`} />}
          {item.contactPhone && <LightTag text={`📞 ${item.contactPhone}`} />}
        </div>
        {item.notes && <p style={{ fontSize: 13, color: "#94a3b8", fontStyle: "italic", margin: 0 }}>"{item.notes}"</p>}
        {item.ngoNote && <p style={{ fontSize: 13, color: "#065f46", margin: "6px 0 0", background: "#f0fdf4", borderRadius: 8, padding: "6px 10px", display: "inline-block" }}>💬 {item.ngoNote}</p>}
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 700, borderRadius: 8, padding: "5px 12px", background: s.bg, color: s.color, display: "inline-flex", alignItems: "center", gap: 5 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot, display: "inline-block" }} />
          {item.status}
        </span>
        <span style={{ fontSize: 11, color: "#94a3b8" }}>
          {item.createdAt ? new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : ""}
        </span>
        <div style={{ display: "flex", gap: 7 }}>
          <button onClick={onDelete} style={{
            background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8,
            padding: "6px 12px", cursor: "pointer", color: "#dc2626",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 12,
            transition: "all 0.15s",
          }}>Delete</button>
          <button onClick={onAction} style={{
            background: "#0f172a", border: "none", borderRadius: 8,
            padding: "6px 14px", cursor: "pointer", color: "#fff",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13,
            transition: "all 0.15s",
          }}>
            Take Action
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Action Modal ───────────────────────────────────────────────────────── */
function ActionModal({ item, onClose, onUpdate }) {
  const [note, setNote] = useState(item.ngoNote || "");
  const [pending, setPending] = useState(false);

  const act = async (status) => {
    setPending(true);
    await onUpdate(item.id, status, note);
    setPending(false);
  };

  const actions = [
    { label: "✓ Accept", status: "Accepted", color: "#065f46", bg: "#d1fae5", border: "#6ee7b7" },
    { label: "🚚 In Transit", status: "In Transit", color: "#1e40af", bg: "#dbeafe", border: "#93c5fd" },
    { label: "✅ Completed", status: "Completed", color: "#4338ca", bg: "#e0e7ff", border: "#a5b4fc" },
    { label: "✕ Reject", status: "Rejected", color: "#991b1b", bg: "#fee2e2", border: "#fca5a5" },
  ];

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(15,23,42,0.45)",
        zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "#fff", border: "1px solid #e2e8f0",
          borderRadius: 22, padding: 32, width: "100%", maxWidth: 480,
          boxShadow: "0 24px 64px rgba(0,0,0,0.15)",
          animation: "fadeUp 0.3s ease",
        }}
      >
        <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 22, color: "#0f172a", margin: "0 0 6px", fontWeight: 800 }}>
          {item.name}
        </h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          <LightTag text={`📍 ${item.location}`} />
          <LightTag text={`Qty: ${item.quantity}`} />
          {item.contactName && <LightTag text={`👤 ${item.contactName}`} />}
          {item.contactPhone && <LightTag text={`📞 ${item.contactPhone}`} />}
        </div>
        {item.notes && (
          <p style={{ fontSize: 13, color: "#64748b", fontStyle: "italic", marginBottom: 20, background: "#f8fafc", borderRadius: 10, padding: "10px 14px" }}>"{item.notes}"</p>
        )}

        <div style={{ marginBottom: 20 }}>
          <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
            Note to Requester (optional)
          </label>
          <textarea
            value={note}
            onChange={e => setNote(e.target.value)}
            rows={3}
            placeholder="e.g. We will arrive at 3pm. Please keep food ready."
            style={{
              width: "100%", background: "#f8fafc", border: "1.5px solid #e2e8f0",
              borderRadius: 12, padding: "12px 16px", color: "#0f172a",
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, resize: "vertical",
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {actions.map(a => (
            <button key={a.status} disabled={pending} onClick={() => act(a.status)} style={{
              border: `1.5px solid ${a.border}`, borderRadius: 12, padding: "13px",
              cursor: pending ? "not-allowed" : "pointer",
              color: a.color, background: a.bg,
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14,
              opacity: pending ? 0.6 : 1, transition: "all 0.15s",
            }}>
              {a.label}
            </button>
          ))}
        </div>

        <button onClick={onClose} style={{
          width: "100%", marginTop: 12, background: "transparent",
          border: "1px solid #e2e8f0", borderRadius: 12, padding: "11px",
          cursor: "pointer", color: "#64748b",
          fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14,
        }}>Cancel</button>
      </div>
    </div>
  );
}

/* ── Shared Atoms ───────────────────────────────────────────────────────── */
function FieldLabel({ children }) {
  return (
    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 7 }}>
      {children}
    </label>
  );
}

const lightInputBase = {
  width: "100%", borderRadius: 12, border: "1.5px solid #e2e8f0",
  padding: "11px 14px", fontSize: 14, color: "#0f172a",
  fontFamily: "'DM Sans', sans-serif", background: "#f8fafc",
  outline: "none", boxSizing: "border-box", transition: "border-color 0.2s",
};
const lightTextareaStyle = { ...lightInputBase, resize: "vertical" };

function LightInput({ placeholder, value, onChange, type = "text" }) {
  return (
    <input type={type} placeholder={placeholder} value={value}
      onChange={e => onChange(e.target.value)} style={lightInputBase} />
  );
}

function LightSelect({ value, onChange, options, placeholder }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}
      style={{ ...lightInputBase, cursor: "pointer" }}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.filter(o => o !== "").map(o => <option key={o}>{o}</option>)}
    </select>
  );
}

function LightTag({ text }) {
  return (
    <span style={{ fontSize: 12, background: "#f1f5f9", color: "#475569", borderRadius: 8, padding: "3px 10px", fontWeight: 600 }}>
      {text}
    </span>
  );
}

/* ── Root ───────────────────────────────────────────────────────────────── */
export default function App() {
  const [role, setRole] = useState(null);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; background: #f8fafc; }
        @keyframes fadeUp   { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes toastIn  { from { opacity:0; transform:translateX(30px); } to { opacity:1; transform:translateX(0); } }
        @keyframes spin     { to { transform: rotate(360deg); } }
        input:focus, textarea:focus, select:focus {
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.10) !important;
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>
      {!role && <RoleSelect onSelect={setRole} />}
      {role === "requester" && <RequesterPortal onBack={() => setRole(null)} />}
      {role === "ngo" && <NGOPortal onBack={() => setRole(null)} />}
    </>
  );
}
