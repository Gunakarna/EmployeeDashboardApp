import React, { useState } from "react";

function Login({ handleLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    // console.log("email:", email, "password:", password);
    handleLogin(email, password);
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center px-4">
      <div className="w-full max-w-md border-2 border-emerald-700 rounded-xl bg-white shadow-lg p-6 sm:p-10">
        <form onSubmit={submitHandler} className="flex flex-col gap-4">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border-2 border-emerald-600 rounded-full px-4 py-2 text-base sm:text-lg placeholder:text-gray-400 text-black outline-none bg-transparent"
            type="email"
            placeholder="Enter your email"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border-2 border-emerald-600 rounded-full px-4 py-2 text-base sm:text-lg placeholder:text-gray-400 text-black outline-none bg-transparent"
            type="password"
            placeholder="Enter password"
            required
          />
          <button className="mt-5 bg-emerald-600 hover:bg-emerald-700 transition rounded-full px-4 py-2 text-base sm:text-lg font-medium text-white">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
