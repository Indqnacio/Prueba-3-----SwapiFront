import { Outlet } from "react-router"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"

const Layout = () => {
    return (
        <div className="w-screen h-screen flex flex-row p-1 overflow-hidden">
            <div>
                <Sidebar />
            </div>
            <div className="flex flex-col p-2 flex-1 gap-2">
                <Navbar />
                <div className="flex-1">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default Layout