import React from "react";

const TaskListNumbers = ({ employee }) => {
  // console.log(employee, "from task list numbers");

  return (
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="rounded-xl py-6 px-9 bg-red-500">
        <h1 className="text-3xl font-semibold text-white">
          {employee?.taskCount.active}
        </h1>
        <h2 className="text-xl font-medium text-white">New Task</h2>
      </div>
      <div className="rounded-xl py-6 px-9 bg-blue-500">
        <h1 className="text-3xl font-semibold text-white">
          {" "}
          {employee?.taskCount.completed}
        </h1>
        <h2 className="text-xl font-medium text-white">completed</h2>
      </div>
      <div className="rounded-xl py-6 px-9 bg-yellow-500">
        <h1 className="text-3xl font-semibold text-white">
          {" "}
          {employee?.taskCount.newtask}
        </h1>
        <h2 className="text-xl font-medium text-white">In Progress</h2>
      </div>
      <div className="rounded-xl py-6 px-9 bg-orange-500">
        <h1 className="text-3xl font-semibold text-white">
          {" "}
          {employee?.taskCount.failed}
        </h1>
        <h2 className="text-xl font-medium text-white">Failed</h2>
      </div>
    </div>
  );
};

export default TaskListNumbers;
