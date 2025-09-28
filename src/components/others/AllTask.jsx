import React, { useContext } from "react";
import { AuthContext } from "../../context/Authprovider";

const AllTask = () => {
  const { userdata } = useContext(AuthContext);
  console.log(userdata.employees, "all task data");

  return (
    <div className="bg-red-600 p-5 rounded-lg w-full mt-10">
      <div className="grid grid-cols-5 bg-white mb-3 px-2 py-2 rounded font-semibold text-center text-xs md:text-lg">
        <h2>Employee Name</h2>
        <h3>New Task</h3>
        <h5>Active Task</h5>
        <h5>Completed</h5>
        <h5>Failed</h5>
      </div>

      {/* Scrollable list */}
      <div className="max-h-[200px] overflow-y-auto w-full">
        {userdata.employees.map((t, index) => (
          <div
            key={index}
            className="grid grid-cols-5 mb-2 px-3 py-2 bg-slate-300 rounded items-center  text-center text-sm md:text-base"
          >
            <h2 className="font-semibold">{t.firstname}</h2>
            <h3>{t.taskCount.newtask}</h3>
            <h5>{t.taskCount.active}</h5>
            <h5>{t.taskCount.completed}</h5>
            <h5>{t.taskCount.failed}</h5>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTask;
