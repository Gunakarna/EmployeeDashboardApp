import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import FailedTask from "./FailedTask";
import CompletedTask from "./CompletedTask";

const TaskList = ({ employee }) => {
  const tasks = employee?.tasks || [];

  // ✅ Remove duplicate tasks by title
  const uniqueTasks = tasks.filter(
    (task, index, self) =>
      index === self.findIndex((t) => t.title === task.title)
  );

  return (
    <div
      id="tasklist"
      className="overflow-x-auto mt-10 rounded-xl shadow-lg h-[55%] flex w-full items-center justify-start gap-5 flex-nowrap overflow-y-scroll"
    >
      {uniqueTasks.length === 0 ? (
        <p className="text-gray-500 text-lg">No tasks assigned.</p>
      ) : (
        uniqueTasks.map((task, index) => (
          <div key={index}>
            {task.active ? (
              <AcceptTask task={task} />
            ) : task.newtask ? (
              <NewTask task={task} />
            ) : task.failed ? (
              <FailedTask task={task} />
            ) : task.completed ? (
              <CompletedTask task={task} />
            ) : null}
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;
