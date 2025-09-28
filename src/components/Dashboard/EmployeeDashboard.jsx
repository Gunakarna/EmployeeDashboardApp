import React from "react";
import Header from "../others/Header";
import TaskListNumbers from "../others/TaskListNumbers";
import TaskList from "../TaskList/TaskList";

function EmployeeDashboard({ employee }) {
  if (!employee)
    return (
      <p className="text-center text-gray-500">Loading employee data...</p>
    );

  return (
    <div className="min-h-screen w-full bg-white rounded-none sm:rounded-xl shadow-lg px-4 sm:px-6 md:px-10 py-6">
      <div className="max-w-6xl mx-auto">
        <Header employee={employee} />

        <TaskListNumbers employee={employee} />
        <TaskList employee={employee} />
      </div>
    </div>
  );
}

export default EmployeeDashboard;
