import React, { useState } from "react";

const Register = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const register = async (e) => {
    e.preventDefault();

    const register_url = window.location.origin + "/djangoapp/register";

    const res = await fetch(register_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userName,
        password,
        firstName,
        lastName,
        email
      })
    });

    const json = await res.json();

    if (json.status) {
      sessionStorage.setItem("username", json.userName);
      window.location.href = "/";
    } else if (json.error === "Already Registered") {
      alert("This username is already registered.");
    } else {
      alert("Registration failed.");
    }
  };

  return (
    <div style={{ maxWidth: "450px", margin: "50px auto" }}>
      <h2>Sign Up</h2>
      <hr />

      <form onSubmit={register}>
        <input
          type="text"
          placeholder="Username"
          className="form-control mb-3"
          onChange={(e) => setUserName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="First Name"
          className="form-control mb-3"
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Last Name"
          className="form-control mb-3"
          onChange={(e) => setLastName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn btn-primary w-100">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
