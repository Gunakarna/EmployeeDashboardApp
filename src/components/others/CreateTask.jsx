import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/Authprovider";

const CreateTask = () => {
  const { userdata, setUserData } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [taskdate, setTaskDate] = useState("");
  const [assignedto, setAssignedto] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const newTask = {
      title,
      taskdate,
      assignedto,
      category,
      description,
      active: false,
      newtask: true,
      completed: false,
      failed: false,
    };

    const data = JSON.parse(localStorage.getItem("employees")) || [];

    data.forEach((emp) => {
      if (emp.firstname === assignedto) {
        if (!emp.tasks) emp.tasks = [];
        if (!emp.taskCount) {
          emp.taskCount = { newtask: 0, completed: 0, failed: 0, active: 0 };
        }

        emp.tasks.push(newTask);
        emp.taskCount.newtask += 1;
      }
    });

    // ✅ Save updated data
    localStorage.setItem("employees", JSON.stringify(data));

    // ✅ Now update context with fresh employees
    setUserData({ ...userdata, employees: data });

    // reset form
    setTitle("");
    setTaskDate("");
    setAssignedto("");
    setCategory("");
    setDescription("");
  };

  return (
    <div className="bg-blue-300 mt-4 p-7 rounded-lg shadow-lg w-full">
      <form
        onSubmit={submitHandler}
        className="w-full flex flex-wrap items-start justify-between gap-6"
      >
        <div className="w-full md:w-[48%] flex flex-col gap-4">
          <label className="text-sm text-red-600 mb-1">Task Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-sm py-2 px-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            type="text"
            placeholder="Make UI design"
          />
          <label className="text-sm text-gray-700 mb-1">Date</label>
          <input
            value={taskdate}
            onChange={(e) => setTaskDate(e.target.value)}
            className="py-2 px-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            type="date"
          />
          <label className="text-sm text-gray-700 mb-1">Assigned to</label>
          <input
            value={assignedto}
            onChange={(e) => setAssignedto(e.target.value)}
            className="py-2 px-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            type="text"
            placeholder="Employee name"
          />
          <label className="text-sm text-gray-700 mb-1">Category</label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="py-2 px-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            type="text"
            placeholder="design, Dev"
          />
        </div>

        <div className="w-full md:w-[48%] flex flex-col gap-4">
          <label className="text-sm text-gray-700 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="py-2 px-3 rounded border border-gray-300 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Task description"
          ></textarea>
          <button className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
