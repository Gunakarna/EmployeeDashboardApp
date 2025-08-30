import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("email:", email, "password:", password);
  };
  return (
    <div className="flex  h-screen w-screen items-center justify-center">
      <div className="border-2 border-emerald-700 p-10 rounded-xl bg-white shadow-lg p-20">
        <form
          onSubmit={(e) => submitHandler(e)}
          className="flex flex-col gap-4 items-center justify-center"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className=" required border-2 border-emerald-600 rounded-full px-4 py-2 text-xl placeholder:text-grey-200  text-black outline-none bg-transparent"
            type="email"
            placeholder="Enter your email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className=" required border-2 border-emerald-600 mt-3 rounded-full placeholder:text-grey-400 px-4 py-2 text-xl text-black outline-none bg-transparent"
            type="password"
            placeholder="Enter password"
          />
          <button className="mt-5 border-none bg-emerald-600 rounded-full px-4 py-2 text-xl text-black outline-none ">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
