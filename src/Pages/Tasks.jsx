import {
  ArrowLeft,
  ClockFadingIcon,
  Filter,
  Trash,
  ChevronDown,
  ChevronUp,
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
const Card = ({ task, onDelete, onStatusChange }) => {
  return (
    <div className="border border-slate-200 rounded-2xl flex flex-col p-4 justify-between gap-2">
      <div className="grid grid-cols-4 items-center gap-2">
        <span className="bg-slate-100 shadow-sm p-1 rounded-md text-xs px-2">
          task {task.id}
        </span>{" "}
        <span className="flex gap-3 items-center bg-orange-500 w-max rounded-xl text-xs text-white p-1 px-2  text-center justify-center">
          {task.priority}
        </span>{" "}
        <span className="text-xs text-nowrap bg-green-500 w-max rounded-xl text-white px-2 p-1">
          {task.courseId}
        </span>{" "}
        <span className="text-xs text-nowrap bg-red-500 w-max rounded-xl text-white px-2 p-1">
          {task.status}
        </span>
        <div className="flex gap-2 items-center text-xs w-full  col-span-4">
          <label htmlFor="status">change task status</label>
          <select
            name="status"
            id="status"
            value={task.status}
            onChange={onStatusChange}>
            <option value="completed">completed</option>
            <option value="pending">pending</option>
          </select>
        </div>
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
  const filters = ["all", "pending", "completed"];
  const timeFilters = ["all", "upcoming", "overdue"];
  const [filter, setFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [timeFilter, setTimeFilter] = useState("all");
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
    const formatDate = (date) => {
      return new Date(date);
    };
    const byStatus = filter == "all" || item.status == filter;
    const byCourse = courseFilter == "all" || item.courseId == courseFilter;
    const byTime =
      timeFilter === "all" ||
      (timeFilter === "overdue" && formatDate(item.deadline) < new Date()) ||
      (timeFilter === "upcoming" && formatDate(item.deadline) > new Date());
    return byStatus && byCourse && byTime;
  });
  const deleteTask = (id) => {
    const filter = tasks.filter((task) => {
      return task.id !== id;
    });
    setTasks(filter);
  };

  const handleStatusChange = (id, stat) => {
    const newTasks = tasks.map((task) => {
      return task.id === id
        ? {
            ...task,
            status: stat,
          }
        : task;
    });
    setTasks(newTasks);
  };
  (useEffect(() => {
    localStorage.setItem("savedTasks", JSON.stringify(tasks));
  }),
    [tasks]);
  const [showFull, setShowFull] = useState(false);

  return (
    <>
      <nav className="grid grid-cols-3 px-10 py-5">
        <Link to={"/"} className="flex text-sm gap-2 items-center">
          <ArrowLeft className="size-4" />
          <span className="md:inline hidden">Back to Dashboard</span>
        </Link>

        <h1 className="text-center text-2xl font-medium"> All Tasks</h1>
      </nav>
      <div
        className={`flex flex-col md:px-10 px-5 py-4 shadow-sm gap-10 bg-slate-300  overflow-hidden ${showFull ? "h-max" : "h-16"}`}>
        {/* filter by status */}
        <div className="flex justify-between ">
          <div className="flex gap-4 items-center ">
            <div className="flex items-center gap-3 text-xs">
              <Filter className="text-slate-300 fill-slate-400 size-4" /> Filter
              by status:
            </div>
            {filters.map((fil) => {
              return (
                <button
                  className={`border border-slate-100 text-xs rounded-full px-4 py-1 cursor-pointer ${
                    fil === filter && "bg-blue-500 text-white"
                  }`}
                  onClick={() => {
                    setFilter(fil);
                  }}>
                  {fil}
                </button>
              );
            })}
          </div>
          <button
            className="text-slate-500 cursor-s-resize"
            onClick={() => {
              showFull ? setShowFull(false) : setShowFull(true);
            }}>
            {showFull ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>

        {/* filter by time */}
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-3 text-xs bg">
            <Filter className="text-slate-300 fill-slate-400 size-4" /> Filter
            by time:
          </div>
          {timeFilters.map((fil) => {
            return (
              <button
                className={`border border-slate-100 text-xs rounded-full px-4 py-1 cursor-pointer ${
                  fil === timeFilter && "bg-blue-500 text-white"
                }`}
                onClick={() => {
                  setTimeFilter(fil);
                }}>
                {fil}
              </button>
            );
          })}
        </div>
        {/* filter by course */}
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-3 text-xs">
            <Filter className="text-slate-300 fill-slate-400 size-4" /> Filter
            by course:
          </div>
          <button
            className={`border border-slate-100 text-xs rounded-full px-4 py-1 cursor-pointer ${
              courseFilter === "all" && "bg-blue-500 text-white"
            }`}
            onClick={() => {
              setCourseFilter("all");
            }}>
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
                  }}>
                  {course.title}
                </button>
              );
            })}
        </div>
      </div>

      <div className="grid md:grid-cols-4 grid-cols-1 gap-4 p-10">
        {filterdTasks.length > 0 &&
          filterdTasks.map((task) => {
            return (
              <Card
                task={task}
                onDelete={() => {
                  deleteTask(task.id);
                }}
                onStatusChange={(e) => {
                  handleStatusChange(task.id, e.target.value);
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
