import { useState } from "react";
import Card from "../components/Card";

function Signup({ goToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSignup = () => {
    if (!name || !email) {
      alert("Fill all fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ name, email }));

    goToLogin();
  };

  return (
    <Card>
      <h2>Signup</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />

      <button onClick={handleSignup}>Signup</button>
    </Card>
  );
}

export default Signup;