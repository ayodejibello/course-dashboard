import {
  ArrowLeft,
  ClockFadingIcon,
  Filter,
  PenBox,
  Trash,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../Components/Button";
// {
//   id: "task-1",
//   courseId: "CSC401",
//   title: "Design Document",
//   description: "Prepare system design",
//   deadline: "2026-02-10",
//   priority: "high",
//   status: "pending"
// }
const Card = ({ task, onDelete }) => {
  return (
    <div className="border border-slate-200 rounded-2xl flex flex-col p-4 justify-between gap-2">
      <div className="grid grid-cols-4 items-center gap-2">
        <span className="bg-slate-100 shadow-sm p-1 rounded-md text-xs px-2">
          task {task.id}
        </span>{" "}
        <span className="flex gap-3 items-center bg-orange-500 rounded-xl text-xs text-white p-1 px-2 w-full text-center justify-center">
          {task.priority}
        </span>{" "}
        <span className="text-xs text-nowrap bg-green-500 rounded-xl text-white px-2 p-1">
          {task.courseId}
        </span>{" "}
        <span className="text-xs text-nowrap bg-red-500 rounded-xl text-white px-2 p-1">
          {task.status}
        </span>
      </div>
      <span className="text-xs flex gap-3 items-center">
        Title: {task.title}
      </span>
      <span className="text-xs flex gap-3 items-center">
        Description: {task.description}
      </span>
      <span className="flex items-center text-xs gap-3">
        <ClockFadingIcon className="size-4 text-blue-500" />
        {task.deadline}
      </span>
      {/* <span>{task.status}</span> */}
      <div className="flex gap-2">
        <Button
          text={"Delete task"}
          leftIcon={<Trash className="size-4" />}
          onClick={onDelete}
        />
      </div>
    </div>
  );
};
const Tasks = () => {
  const filters = ["all", "overdue", "upcoming", "pending", "completed"];
  const [filter, setFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("savedTasks");
    if (savedTasks) {
      return JSON.parse(savedTasks);
    } else {
      return [];
    }
  });
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem("savedCourses");
    return saved ? JSON.parse(saved) : [];
  });
  const filterdTasks = tasks?.filter((item) => {
    const byStatus = filter == "all" || item.status == filter;
    const byCourse = courseFilter == "all" || item.courseId == courseFilter;
    return byStatus && byCourse;
  });
  const deleteTask = (id) => {
    const filter = tasks.filter((task) => {
      return task.id !== id;
    });
    setTasks(filter);
  };
  useEffect(() => {
    localStorage.setItem("savedTasks", JSON.stringify(tasks));
  }),
    [tasks];
  return (
    <>
      <nav className="grid grid-cols-3 px-10 py-5">
        <Link to={"/"} className="flex text-sm gap-2 items-center">
          <ArrowLeft className="size-4" />
          Back to Dashboard
        </Link>

        <h1 className="text-center text-2xl font-medium"> All Tasks</h1>
      </nav>
      <div className="flex flex-col px-10 py-4 shadow-sm gap-10">
        {/* filter by status */}
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-3 text-xs">
            <Filter className="text-slate-300 fill-slate-400" /> Filter by
            status:
          </div>
          {filters.map((fil) => {
            return (
              <button
                className={`border border-slate-100 text-xs rounded-full px-4 py-1 cursor-pointer ${
                  fil === filter && "bg-blue-500 text-white"
                }`}
                onClick={() => {
                  setFilter(fil);
                }}
              >
                {fil}
              </button>
            );
          })}
        </div>
        {/* filter by course */}
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-3 text-xs">
            <Filter className="text-slate-300 fill-slate-400" /> Filter by
            course:
          </div>
          <button
            className={`border border-slate-100 text-xs rounded-full px-4 py-1 cursor-pointer ${
              courseFilter === "all" && "bg-blue-500 text-white"
            }`}
            onClick={() => {
              setCourseFilter("all");
            }}
          >
            all
          </button>
          {courses.length > 0 &&
            courses.map((course) => {
              return (
                <button
                  className={`border border-slate-100 text-xs rounded-full px-4 py-1 cursor-pointer ${
                    course.id === courseFilter && "bg-blue-500 text-white"
                  }`}
                  onClick={() => {
                    setCourseFilter(course.id);
                    console.log(course.id);
                  }}
                >
                  {course.title}
                </button>
              );
            })}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 p-10">
        {filterdTasks.length > 0 &&
          filterdTasks.map((task) => {
            return (
              <Card
                task={task}
                onDelete={() => {
                  deleteTask(task.id);
                }}
              />
            );
          })}
      </div>
      {filterdTasks.length === 0 && (
        <div className=" w-full text-center">
          No tasks found,{" "}
          <Link to={"/courses"} className="underline ">
            proceed to courses to add tasks
          </Link>
        </div>
      )}
    </>
  );
};
export default Tasks;
