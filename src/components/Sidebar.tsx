import { BsFillPeopleFill } from "react-icons/bs";
import { FaCircleChevronRight, FaDna } from "react-icons/fa6";
import { IoPlanetSharp } from "react-icons/io5";
import { RiFilmFill, RiSpaceShip2Fill } from "react-icons/ri";
import { TbMotorbikeFilled } from "react-icons/tb";
import LinkSidebar from "./LinkSidebar";
import { useState } from "react";



const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const stylesClose = "w-14 h-full bg-black rounded-lg p-3 flex gap-15 flex-col items-center justify-between  transition-all duration-300";
    const stylesOpen = "w-35 h-full bg-black rounded-lg p-3 flex gap-15 flex-col items-center justify-between transition-all duration-300";

    return (
        <div className={isOpen ? stylesOpen : stylesClose}>
            <div className={`w-full flex duration-300 ${isOpen ? "justify-end" : 'justify-center'}`}>
                <button
                    className={`text-white w-fit h-fit 
                        cursor-pointer hover:scale-105 transition ease-in-out 
                        hover:text-indigo-500 ${isOpen ? "rotate-180 duration-300" : 'duration-300'}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <FaCircleChevronRight size={25} />
                </button>
            </div>
            {/* módulos */}
            <div className={`flex flex-col h-full gap-10 items-center ${isOpen ? 'w-full items-start ' : ''} `}>
                <LinkSidebar to="/" title="Ir a personajes" text="Personajes" isOpen={isOpen} icon={<BsFillPeopleFill size={19} />} />
                <LinkSidebar to="/films" title="Ir a películas" text="Películas" isOpen={isOpen} icon={<RiFilmFill size={19} />} />
                <LinkSidebar to="/planets" title="Ir a planetas" text="Planetas" isOpen={isOpen} icon={<IoPlanetSharp size={19} />} />
                <LinkSidebar to="/species" title="Ir a especies" text="Especies" isOpen={isOpen} icon={<FaDna size={18} />} />
                <LinkSidebar to="/starships" title="Ir a naves espaciales" text="Naves" isOpen={isOpen} icon={<RiSpaceShip2Fill size={19} />} />
                <LinkSidebar to="/vehicles" title="Ir a vehículos" text="Vehículos" isOpen={isOpen} icon={<TbMotorbikeFilled size={19} />} />
            </div>
        </div >
    )

}

export default Sidebar;