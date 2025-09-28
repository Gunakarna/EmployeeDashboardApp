import React from "react";

const AcceptTask = ({ task }) => {
  return (
    <div className="flex-shrink-0 w-[300px] h-full bg-orange-200 p-5 rounded-lg shadow-md">
      <div className="flex justify-between">
        <h3 className="bg-yellow-200 px-3 py-1 rounded text-sm">
          {task.category || "High"}
        </h3>
        <h4 className="text-sm">{task.date || task.taskdate}</h4>
      </div>

      <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>
      <p className="mt-3 text-sm text-gray-600">{task.description}</p>

      <div className="flex justify-between mt-4">
        <button className="bg-green-500 px-3 py-1 rounded text-sm text-white mt-5">
          Mark as Completed
        </button>
        <button className="bg-red-500 px-3 py-1 rounded text-sm text-white mt-5">
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
