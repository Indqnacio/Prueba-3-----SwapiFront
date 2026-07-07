import { useState } from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ getValue }: { getValue: (value: string) => void }) => {
    const [value, setValue] = useState('')

    const sendValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        getValue(e.target.value);
        setValue(e.target.value);
    }

    return (
        <div className="w-full h-10 relative">
            <input
                type="text"
                value={value}
                onChange={sendValue}
                placeholder="Búsqueda"
                className="font-semibold w-full h-full p-2 pl-10 shadow rounded-lg focus:outline-2 focus:outline-indigo-500"
            />
            <FaSearch className="absolute top-3 left-3 text-[#7f7f7f]" />
        </div>
    )

}

export default SearchBar;