import { ArrowLeft, LinkIcon } from "lucide-react";
import { Link } from "react-router-dom";
const Information = () => {
  return (
    <>
      <nav className="h-20 w-full mb-4 grid grid-cols-3 items-center p-3 shadow-sm sticky top-0 bg-white">
        <Link className="flex items-center text-sm gap-2" to={"/"}>
          <ArrowLeft />
          back to dashboard
        </Link>
        <h1 className="font-medium text-center text-xl">Product Information</h1>
      </nav>
      <div className="p-10">
        <h1 className="text-xl text-center font-medium py-5">
          {" "}
          About This App
        </h1>
        <p>
          {" "}
          This Course Management Dashboard is designed to help manage courses,
          track progress, and organize information efficiently. It provides a
          simple and clear interface for handling all course-related tasks.
        </p>
        <h2 className="text-lg text-center font-medium py-4"> About Me</h2>
        <p>
          {" "}
          Hi, I’m Abdullah, a frontend developer learning React, Tailwind CSS,
          and Next.js. This project is part of my learning journey and
          demonstrates my skills in building interactive web applications.
          <a
            href="https://portfolio-blue-swart.vercel.app"
            className="flex items-center gap-2 underline"
          >
            Link to my portfolio <LinkIcon className="size-4 text-blue-500" />
          </a>
        </p>
      </div>
    </>
  );
};
export default Information;
