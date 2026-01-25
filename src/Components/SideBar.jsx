import { School, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const SideBar = ({ pages }) => {
  const [fullView, setFullView] = useState(false);
  const toggleView = () => {
    fullView ? setFullView(false) : setFullView(true);
  };
  return (
    <>
      {/*desktop side bar */}
      <aside className="md:flex hidden flex-col gap-7 shadow-sm px-10 py-10">
        <div className="mb-8 text-2xl font-bold text-nowrap text-blue-500 flex gap-3 items-center">
          <School />
          Course Tracker
        </div>

        {pages.map((page) => {
          return (
            <Link
              className="capitalize flex gap-3 text-sm hover:bg-blue-500 hover:text-white px-4 py-2 rounded-md transition-colors ease-linear duration-200 items-center"
              to={page.link}>
              {page.leftIcon}
              {page.name}
            </Link>
          );
        })}
      </aside>
      {/* mobile side bar */}
      <aside
        className={`flex md:hidden flex-col gap-7 shadow-sm px-5 py-10 overflow-hidden transition-all ease-linear duration-200 top-0 bottom-0 bg-white ${fullView ? "w-2/3 absolute" : "w-20"}`}>
        <div className="flex justify-between gap-3 items-center mb-8">
          <span
            className={`${fullView ? "flex" : "hidden"}  text-xl font-bold text-nowrap text-blue-500 gap-3 items-center`}>
            <School />
            Course Tracker
          </span>
          <button onClick={toggleView}>
            {fullView ? (
              <button className=" bg-blue-500 p-2 rounded-xl hover:opacity-30 cursor-pointer transition-colors duration-100 ease-in-out">
                <ChevronLeft className="text-white rounded-full size-4" />
              </button>
            ) : (
              <button className=" bg-blue-500 p-2 rounded-xl hover:opacity-30 cursor-pointer transition-colors duration-100 ease-in-out">
                <ChevronRight className="text-white  rounded-full size-4" />
              </button>
            )}
          </button>
        </div>
        {fullView &&
          pages.map((page) => {
            return (
              <Link
                className="capitalize flex gap-3 text-xs hover:bg-blue-500 hover:text-white px-4 py-2 rounded-md transition-colors ease-linear duration-200 items-center"
                to={page.link}>
                {page.leftIcon}
                {page.name}
              </Link>
            );
          })}
      </aside>
    </>
  );
};
export default SideBar;
