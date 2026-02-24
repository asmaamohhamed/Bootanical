import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      savedUser.email === email &&
      savedUser.password === password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div>

      <div className="bg-green-700 text-white py-10 text-center">
        <h1 className="text-4xl font-bold mb-3 py-15">Login</h1>
      </div>

      <div className="container mx-auto px-6 py-16 flex justify-center">
        <div className="w-full md:w-1/2 lg:w-1/3 border p-10 rounded-lg shadow-lg">

          <h2 className="text-2xl font-semibold mb-6 text-center">
            Login to Your Account
          </h2>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="block mb-2 text-sm font-medium">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border p-3 rounded focus:outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border p-3 rounded focus:outline-none focus:border-green-600"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition"
            >
              Login
            </button>

          </form>

          <p className="text-center text-sm mt-6">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-green-600 cursor-pointer hover:underline"
            >
              Register
            </span>
          </p>

        </div>
      </div>

    </div>
  );
}