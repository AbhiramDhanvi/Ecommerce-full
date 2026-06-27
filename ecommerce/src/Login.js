import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [login, setLogin] = useState({
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setLogin({
      ...login,
      [name]: value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/users/login",
        login
      );
      console.log(response.data);
      setMessage(response.data.message);
    } catch (error) {
      console.log(error);
      setMessage("Login Failed");
    }
  };

  return (
    <div>
      <h2>User Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <br />
          <input
            type="email"
            name="email"
            value={login.email}
            onChange={handleChange}
          />
        </div>
        <br />
        <div>
          <label>Password</label>
          <br />
          <input
            type="password"
            name="password"
            value={login.password}
            onChange={handleChange}
          />
        </div>
        <br />
        <button type="submit">
          Login
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;