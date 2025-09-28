import React from "react";
import Header from "../others/Header";
import CreateTask from "../others/CreateTask";
import AllTask from "../others/AllTask";

const AdminDashboard = ({ admin }) => {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <header className=" max-w-6xl mx-auto w-full">
        <Header admin={admin} />
      </header>

      <main className="flex-1 px-4 sm:px-6 md:px-8 py-6 space-y-6">
        <CreateTask />
        <AllTask />
      </main>
    </div>
  );
};

export default AdminDashboard;
