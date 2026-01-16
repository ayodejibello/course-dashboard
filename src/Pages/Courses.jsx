import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../Components/Button";
import { ArrowLeft, ChevronDown, Plus, Trash, X } from "lucide-react";
import MessageModal from "../Components/MessageModal";
import SideBar from "../Components/SideBar";
const colors = [
  "bg-teal-500",
  "bg-cyan-500",
  "bg-orange-500",
  "bg-purple-500",
  "bg-slate-500",
  "bg-amber-500",
  "bg-pink-500",
  "bg-emerald-500",
  "bg-green-500",
  "bg-fuchsia-500",
  "bg-lime-500",
  "bg-rose-500",
  "bg-sky-500",
  "bg-indigo-500",
];

const LabelInput = ({ name, placeHolder, onChange, type }) => {
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={name}
        className="text-sm text-slate-500 bg-pi capitalize font-medium"
      >
        {name}
      </label>
      <input
        type={type || "text"}
        name={name}
        className="w-full p-2 text-sm border rounded-lg border-slate-200"
        required
        placeholder={placeHolder}
        onChange={onChange}
      />
    </div>
  );
};
const Card = ({ course, onClick, onDelete }) => {
  const [showFull, setShowFull] = useState(false);
  const toggleView = () => {
    showFull ? setShowFull(false) : setShowFull(true);
  };
  return (
    <div
      key={course.id}
      className={`flex gap-5 p-3 flex-col border ${
        course.color ? course.color : "bg-blue-500"
      } text-sm border-slate-300 rounded-xl text-white h-max`}
    >
      <span className="captalize ">Course Code: {course.id}</span>
      <span className="capitalize ">Title: {course.title}</span>
      <span className="capitalize">Offered by: {course.lecturer}</span>
      <div className="flex items-center gap-2">
        <Button
          rightIcon={<Plus className="size-4" />}
          text={"add a task to course"}
          onClick={onClick}
        />
        <Button
          rightIcon={<Trash className="size-4" />}
          text={"Delete course"}
          onClick={onDelete}
        />
      </div>
    </div>
  );
};
const Courses = () => {
  const [msg, setMsg] = useState("");
  const colorName = (color) => {
    const [first, last] = color.split("bg-");
    return last.split("-500");
  };
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem("savedCourses");
    return saved ? JSON.parse(saved) : [];
  });
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("savedTasks");
    return saved ? JSON.parse(saved) : [];
  });
  //display and hide states
  const [showCourseCard, setShowCourseCard] = useState(false);
  const [showTaskCard, setShowTaskCard] = useState(false);
  const [courseValues, setCourseValues] = useState({
    id: "",
    title: "",
    lecturer: "",
    color: "",
  });
  const [taskValue, setTaskValue] = useState({
    id: "",
    courseId: "",
    title: "",
    description: "",
    deadline: "",
    priority: "high",
    status: "pending",
  });
  const [theId, setTheId] = useState("");
  //handleInputForm
  const handleInputForm = (e) => {
    const { name, value } = e.target;
    setCourseValues((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });

    console.log(courseValues);
  };
  //handling form submition
  const handleSubmit = () => {
    const isComplete =
      courseValues.id &&
      courseValues.title &&
      courseValues.lecturer &&
      courseValues.color;
    isComplete
      ? setCourses((prev) => {
          return [...prev, courseValues];
        })
      : () => {
          setMsg("Course has been added");
          setTimeout(() => {
            setMsg("");
          }, 800);
        };
  };

  //handling course deletion
  const handleDelete = (id) => {
    const newArray = courses.filter((course) => {
      return course.id !== id;
    });
    setCourses(newArray);
    setMsg("Course has been deleted");
    setTimeout(() => {
      setMsg("");
    }, 800);
  };

  //handleTaskForm
  const handleTaskForm = (e) => {
    const { name, value } = e.target;
    setTaskValue((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
    console.log(taskValue);
  };
  const handleTaskSubmit = () => {
    setTasks((prev) => {
      return [
        ...prev,
        {
          ...taskValue,
          courseId: theId,
          id: Math.floor(
            Math.random() + Math.random() * 100 + Math.random() + 5
          ),
        },
      ];
    });
    setMsg("Task has been submitted");
    setTimeout(() => {
      setMsg("");
    }, 800);
  };
  useEffect(() => {
    localStorage.setItem("savedCourses", JSON.stringify(courses));
  }, [courses]);
  useEffect(() => {
    localStorage.setItem("savedTasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <>
      <nav className="h-20 w-full mb-4 grid grid-cols-3 items-center p-3 shadow-sm sticky top-0 bg-white">
        <Link className="flex items-center text-sm gap-2" to={"/"}>
          <ArrowLeft />
          back to dashboard
        </Link>
        <h1 className="font-medium text-center text-xl">Course Management</h1>
        <Button
          rightIcon={<Plus className="size-5" />}
          text={"Add a new course"}
          style={"justify-self-end text-xs"}
          onClick={() => {
            showCourseCard ? setShowCourseCard(false) : setShowCourseCard(true);
          }}
        />
      </nav>
      {msg && (
        <MessageModal
          msg={msg}
          style={"absolute top-30 right-1/2 left-1/2 -translate-x-1/2 "}
          onClick={() => {
            setMsg("");
          }}
        />
      )}
      <div className=" min-h-screen p-10">
        <h1 className="text-xl font-medium text-center">All Courses</h1>
        <div className="w-full grid grid-cols-3 gap-2 mt-20">
          {courses.length === 0 && (
            <h3 className="text-sm text-slate-400 mt-10 text-center col-span-5 tracking-5">
              You don't have any courses, you need to add a course!
            </h3>
          )}
          {courses.length > 0 &&
            courses.map((course) => {
              return (
                <Card
                  course={course}
                  onClick={() => {
                    setShowTaskCard(true);
                    setTheId(course.id);
                  }}
                  onDelete={() => {
                    handleDelete(course.id);
                  }}
                />
              );
            })}
        </div>
        {showTaskCard && (
          <div className="flex flex-col gap-3 shadow-sm rounded-xl absolute top-22 md:w-2/3 bg-white p-10">
            <button
              className="self-end shadow-sm p-1 rounded-full cursor-pointer bg-blue-400 text-white"
              onClick={() => {
                setShowTaskCard("");
                setTheId("");
              }}
            >
              <X className="size-4" />
            </button>

            <LabelInput
              name={"title"}
              placeHolder={"enter task title"}
              onChange={handleTaskForm}
            />
            <LabelInput
              name={"description"}
              placeHolder={"enter task description"}
              onChange={handleTaskForm}
            />
            <LabelInput
              name={"deadline"}
              type={"date"}
              onChange={handleTaskForm}
            />
            <div className="flex flex-col gap-2 text-sm">
              <label
                htmlFor="priority"
                className="text-sm text-slate-500 capitalize font-medium"
              >
                Choose a priority for your task
              </label>
              <select
                name="priority"
                id="priority"
                className="border border-slate-300 rounded-lg p-2"
                onChange={handleTaskForm}
              >
                <option value="high">high</option>
                <option value="medium">medium</option>
                <option value="low">low</option>
              </select>
            </div>
            <Button
              text={"Save task"}
              onClick={() => {
                handleTaskSubmit();
                setShowTaskCard(false);
              }}
            />
          </div>
        )}
        {showCourseCard && (
          <div className="border border-slate-200 p-3 rounded-xl flex flex-col gap-3 fixed top-24 right-5 bg-white shadow-sm md:w-2/3">
            <LabelInput
              name={"id"}
              placeHolder={"Enter course code"}
              onChange={(e) => {
                handleInputForm(e);
              }}
            />
            <LabelInput
              name={"title"}
              placeHolder={"Enter course title"}
              onChange={(e) => {
                handleInputForm(e);
              }}
            />
            <LabelInput
              name={"lecturer"}
              placeHolder={"Enter name of course lecturer"}
              onChange={(e) => {
                handleInputForm(e);
              }}
            />
            <select
              name="color"
              className="w-full p-2 text-sm border rounded-lg border-slate-200 text-slate-600"
              onChange={(e) => {
                handleInputForm(e);
              }}
            >
              <option selected disabled>
                Select a color to for course
              </option>
              {colors.map((color) => {
                return (
                  <option value={color} className="flex items-center gap-2">
                    {colorName(color)}{" "}
                    <div className={`${color} rounded-full w-5 h-5`}></div>
                  </option>
                );
              })}
            </select>
            <Button
              text={"Add Course"}
              onClick={() => {
                handleSubmit();
                setShowCourseCard(false);
              }}
            />
          </div>
        )}
      </div>
    </>
  );
};
export default Courses;
