import type { ReactElement } from "react";
import { Link } from "react-router"

const LinkSidebar = ({ to, title, icon, text, isOpen }: { to: string, title: string, icon: ReactElement, text: string, isOpen: boolean }) => {
    return (
        <Link
            to={to}
            className="text-white hover:text-indigo-300 hover:scale-108 transition ease-in-out duration-200 flex flex-row justify-center items-center gap-2"
            title={title}
        >
            {icon}
            <p className={`font-semibold transition-all ${isOpen ? "block" : "hidden"}`}>{text}</p>
        </Link>
    )
}


export default LinkSidebar;