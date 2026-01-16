import { School } from "lucide-react"
import { Link } from "react-router-dom"

const SideBar = ({pages})=>{
    return (
        <aside className="flex flex-col gap-7 shadow-sm px-10 py-10">
            <div className="mb-8 text-2xl font-bold text-nowrap text-blue-500 flex gap-3 items-center"><School/>Course Tracker</div>
            {pages.map((page)=>{
                return(<Link className="capitalize flex gap-3 text-sm hover:bg-blue-500 hover:text-white px-4 py-2 rounded-md transition-colors ease-linear duration-200 items-center" to={page.link}>{page.leftIcon}{page.name}</Link>)
            })}
        </aside>
    )
}
export default SideBar