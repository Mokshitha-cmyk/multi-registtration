import { useState } from "react";
import Card from "../components/Card";

function Login({ goToSignup, goToWizard }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Enter details");
      return;
    }

    // Save user info
    localStorage.setItem("user", JSON.stringify({ email }));

    goToWizard();
  };

  return (
    <Card>
      <h2>Login</h2>

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

      <button onClick={handleLogin}>Login</button>

      <p onClick={goToSignup}>Signup</p>
    </Card>
  );
}

export default Login;