import { useState, useEffect } from "react";
import axios from "axios";
import "./index.css";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/users")
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Fetch failed:", error);
        setErr(error.message || "Failed to load data");
        setLoading(false);
      });
  }, []);


  const filtered = users.filter(u => {
    const term = search.toLowerCase();
    const matchesName = u.username?.toLowerCase().includes(term);
    const matchesEmail = u.email?.toLowerCase().includes(term);
    const matchesRole = u.roles?.toLowerCase().includes(term);
    const matchesId = u.id?.toString().includes(term);
    
    return matchesName || matchesEmail || matchesRole || matchesId;
  });

  return (
    <div className="main-wrapper">
      <div className="portal-header">
        <h1>INGAZI Management System</h1>
        <p>Users Administration Panel</p>
      </div>

      {loading && <p className="msg-loading">Loading users...</p>}
      {err && <p className="msg-error">Error: {err}</p>}

      {!loading && !err && (
        <>
          
          <div className="action-row">
            <input
              type="text"
              className="search-box"
              placeholder="Search users..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span className="count-label">
              Total Count: {filtered.length}
            </span>
          </div>

          {filtered.length === 0 ? (
            <p className="msg-empty">No matching users found.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Email Address</th>
                  <th>Assigned Roles</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <tr key={u.id} className={i % 2 === 0 ? "row-even" : "row-odd"}>
                    <td className="col-id">{u.id}</td>
                    <td>{u.username}</td>
                    <td className="col-email">{u.email}</td>
                    <td>
                      
                      {(u.roles || "No Role Assigned").split(", ").map((role, idx) => (
                        <span key={idx} className="badge-role">
                          {role}
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
}

export default App;
