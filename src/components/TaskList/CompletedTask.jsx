import React from "react";

const CompletedTask = ({ task }) => {
  if (!task) return null;

  return (
    <div className="flex-shrink-0 w-[300px] h-full bg-orange-200 p-5 rounded-lg shadow-md">
      <div className="flex justify-between">
        <h3 className="bg-yellow-200 px-3 py-1 rounded text-sm">
          {task.category || "High"}
        </h3>
        <h4 className="text-sm">{task.date}</h4>
      </div>

      <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>
      <p className="mt-3 text-sm text-gray-600">{task.description}</p>

      <div className="flex justify-between mt-4">
        <button className="bg-yellow-500 px-3 py-1 rounded text-sm text-white mt-5">
          Completed Task
        </button>
      </div>
    </div>
  );
};

export default CompletedTask;
