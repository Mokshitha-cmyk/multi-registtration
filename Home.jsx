import Card from "../components/Card";
import History from "../wizard/History";
import { useState } from "react";

function Home({ setPage }) {
  const [view, setView] = useState("menu");

  const user = JSON.parse(localStorage.getItem("user"));

  // SHOW HISTORY
  if (view === "history") {
    return (
      <>
        <button onClick={() => setView("menu")}>⬅ Back</button>
        <History />
      </>
    );
  }

  // SHOW USER INFO
  if (view === "profile") {
    return (
      <Card>
        <h2>User Info</h2>
        <p>Name: {user?.name || "Not available"}</p>
        <p>Email: {user?.email}</p>

        <button onClick={() => setView("menu")}>Back</button>
      </Card>
    );
  }

  // DASHBOARD MENU
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Dashboard</h1>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginTop: "40px",
        flexWrap: "wrap"
      }}>

        <Card>
          <h3>Create Event</h3>
          <button onClick={() => setPage("wizard")}>Start</button>
        </Card>

        <Card>
          <h3>History</h3>
          <button onClick={() => setView("history")}>View</button>
        </Card>

        <Card>
          <h3>User Info</h3>
          <button onClick={() => setView("profile")}>View</button>
        </Card>

      </div>
    </div>
  );
}

export default Home;