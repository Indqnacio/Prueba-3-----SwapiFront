import NiceModal from "@ebay/nice-modal-react";
import type { ReactElement } from "react";
import { IoMdAdd } from "react-icons/io";


const TitleBar = ({ title = ' ', icon, modalId }: { title?: string, icon?: ReactElement, modalId: string }) => {
    return (
        <div className="flex flex-row items-center justify-between w-full h-15 rounded-lg shadow p-3">
            <div className="flex items-center gap-2 flex-row text-indigo-500 text-shadow-lg">
                {icon}
                <h1 className="text-2xl font-bold text-shadow-lg">
                    {title}
                </h1>
            </div>
            <button
                className={`bg-indigo-500/15 flex flex-row 
                    items-center justify-center rounded-3xl px-3 
                    py-2 text-indigo-500 font-bold text-sm 
                    hover:bg-indigo-500 hover:text-white
                    hover:scale-103 cursor-pointer transition ease-in-out`
                }
                onClick={() => NiceModal.show(modalId)}
            >
                <IoMdAdd size={18} />
                Agregar registro
            </button>
        </div>
    );
}

export default TitleBar;