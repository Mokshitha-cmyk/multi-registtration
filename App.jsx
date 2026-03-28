import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import EventWizard from "./wizard/Eventwizard";
import "./styles.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Navbar setPage={setPage} />

     {page === "home" && <Home setPage={setPage} />}
      {page === "login" && (
        <Login
          goToSignup={() => setPage("signup")}
          goToWizard={() => setPage("wizard")}
        />
      )}
      {page === "signup" && (
        <Signup goToLogin={() => setPage("login")} />
      )}
      {page === "wizard" && <EventWizard />}
    </>
  );
}

export default App;