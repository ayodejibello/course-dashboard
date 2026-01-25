import {
  FolderCheckIcon,
  Clock,
  Book,
  Info,
  Plus,
  CalendarDaysIcon,
} from "lucide-react";
import { useState, useEffect } from "react";
import Button from "../Components/Button";
const dateToday = (theDate) => {
  return `${
    theDate.getMonth() + 1
  } - ${theDate.getDate()} - ${theDate.getFullYear()}`;
};
import SideBar from "../Components/SideBar";
import { useNavigate } from "react-router-dom";
const pages = [
  {
    name: "dashboard",
    leftIcon: <FolderCheckIcon />,
    link: "/",
  },
  {
    name: "tasks",
    leftIcon: <Clock />,
    link: "/tasks",
  },
  {
    name: "courses",
    leftIcon: <Book />,
    link: "/courses",
  },
  {
    name: "information",
    leftIcon: <Info />,
    link: "/information",
  },
];

const Dashboard = () => {
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    setDate(new Date());
  }, []);
  const navigate = useNavigate();
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem("savedCourses");
    return JSON.parse(saved);
  });
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("savedTasks");
    return JSON.parse(saved);
  });
  const overdue = tasks?.filter((task) => {
    const itsdate = new Date(task.deadline);
    return itsdate < new Date();
  });

  const pending = tasks?.filter((task) => {
    return task.status === "pending";
  });
  return (
    <>
      <div className="flex min-h-screen">
        <SideBar pages={pages} />
        <div className="w-full flex flex-col">
          {/* main dashboard */}
          <div className=" h-full md:p-10 p-5 flex flex-col gap-8">
            <div className="flex justify-between md:flex-row flex-col">
              {" "}
              <h1 className="text-xl font-medium">Good day Scholar</h1>{" "}
              <span className="flex gap-2 text-sm items-center">
                <CalendarDaysIcon /> {dateToday(date)}
              </span>
            </div>
            <div className="flex">
              <Button
                rightIcon={<Plus />}
                text={"Add a new course"}
                onClick={() => {
                  navigate("/courses");
                }}
              />
            </div>
            <div className="grid md:grid-cols-4 grid-cols-1 gap-7">
              <div className="border border-slate-200 rounded-xl p-5 px-8 flex flex-col font-medium capitalize items-center text-sm gap-4">
                All courses{" "}
                <span className="text-xl font-bold">
                  {courses?.length || 0}
                </span>
              </div>
              <div className="border border-slate-200 rounded-xl p-5 px-8 flex flex-col font-medium capitalize items-center text-sm gap-4">
                All tasks{" "}
                <span className="text-xl font-bold">{tasks?.length || 0}</span>
              </div>
              <div className="border border-slate-200 rounded-xl p-5 px-8 flex flex-col font-medium capitalize items-center text-sm gap-4">
                Pending tasks{" "}
                <span className="text-xl font-bold">
                  {pending?.length || 0}
                </span>
              </div>
              <div className="border border-slate-200 rounded-xl p-5 px-8 flex flex-col font-medium capitalize items-center text-sm gap-4">
                Overdue tasks{" "}
                <span className="text-xl font-bold">
                  {overdue?.length || 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Dashboard;
