import type { ReactElement } from "react";
import { NavLink } from "react-router"

const LinkSidebar = ({ to, title, icon, text, isOpen }: { to: string, title: string, icon: ReactElement, text: string, isOpen: boolean }) => {
    return (
        <NavLink
            to={to}
            className={({ isActive }) => isActive ? "text-indigo-400 flex flex-row justify-center items-center gap-2" : `text-white hover:text-indigo-400 hover:scale-108 transition ease-in-out duration-200 flex flex-row justify-center items-center gap-2`}
            title={title}
        >
            {icon}
            <p className={`font-semibold transition-all ${isOpen ? "block" : "hidden"}`}>{text}</p>
        </NavLink>
    )
}


export default LinkSidebar;