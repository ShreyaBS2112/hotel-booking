import { useEffect, useState } from "react";
import API from "../services/api";

export default function AdminDashboard() {

  const [stats, setStats] = useState({
    users: 0,
    bookings: 0,
    hotels: 0
  });

  const [users, setUsers] = useState([]);

  useEffect(() => {

    const fetchAdminData = async () => {

      try {

        const usersRes = await API.get("/auth/users");

        setUsers(usersRes.data);

        setStats({
          users: usersRes.data.length,
          bookings: 24,
          hotels: 12
        });

      } catch (err) {
        console.log(err);
      }
    };

    fetchAdminData();

  }, []);

  return (
    <div className="dashboard-wrapper">

      <div className="results-header">

        <div>
          <p className="results-eyebrow">
            ✦ Administration Panel
          </p>

          <h2 className="results-title">
            Admin Dashboard
          </h2>

          <p className="results-meta">
            Manage users, reservations and hotels
          </p>
        </div>

      </div>

      {/* STATS */}
      <div className="values-grid">

        <div className="value-card">
          <h3>Total Users</h3>

          <div
            style={{
              fontSize: "2.5rem",
              color: "#D4AF37",
              marginTop: "10px"
            }}
          >
            {stats.users}
          </div>
        </div>

        <div className="value-card">
          <h3>Total Bookings</h3>

          <div
            style={{
              fontSize: "2.5rem",
              color: "#D4AF37",
              marginTop: "10px"
            }}
          >
            {stats.bookings}
          </div>
        </div>

        <div className="value-card">
          <h3>Total Hotels</h3>

          <div
            style={{
              fontSize: "2.5rem",
              color: "#D4AF37",
              marginTop: "10px"
            }}
          >
            {stats.hotels}
          </div>
        </div>

      </div>

      {/* USERS TABLE */}
      <div
        style={{
          marginTop: "40px",
          background: "#181818",
          padding: "30px",
          borderRadius: "14px",
          border: "1px solid rgba(212,175,55,0.2)"
        }}
      >

        <h2
          style={{
            marginBottom: "20px",
            color: "#D4AF37"
          }}
        >
          Registered Users
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >

          <thead>
            <tr
              style={{
                borderBottom: "1px solid rgba(212,175,55,0.2)"
              }}
            >
              <th
                style={{
                  textAlign: "left",
                  padding: "12px"
                }}
              >
                Name
              </th>

              <th
                style={{
                  textAlign: "left",
                  padding: "12px"
                }}
              >
                Email
              </th>

              <th
                style={{
                  textAlign: "left",
                  padding: "12px"
                }}
              >
                Role
              </th>
            </tr>
          </thead>

          <tbody>

            {users.map((user) => (

              <tr
                key={user._id}
                style={{
                  borderBottom:
                    "1px solid rgba(255,255,255,0.05)"
                }}
              >

                <td style={{ padding: "12px" }}>
                  {user.name}
                </td>

                <td style={{ padding: "12px" }}>
                  {user.email}
                </td>

                <td
                  style={{
                    padding: "12px",
                    color:
                      user.role === "admin"
                        ? "#D4AF37"
                        : "#F5F0E8"
                  }}
                >
                  {user.role}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}