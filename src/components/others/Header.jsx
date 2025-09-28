import React from "react";

const Header = ({ employee }) => {
  const handleLogout = () => {
    localStorage.setItem("loggeduser", "");
    window.location.reload();
  };
  console.log(employee, "emp in header");

  return (
    <div className="flex justify-between items-end p-4 shadow-md bg-orange-100 rounded-lg">
      <h1 className="text-2xl sm:text-3xl font-bold">
        Hello <br />
        <span className="font-semibold">
          {employee?.firstname || "Admin"} 👋
        </span>
      </h1>
      <button
        onClick={handleLogout}
        className="bg-blue-500 px-4 sm:px-5 py-2 rounded-md text-base sm:text-lg font-medium text-white shadow-md hover:shadow-lg transition"
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;
