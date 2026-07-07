import { MdNavigateBefore, MdNavigateNext, MdSkipNext, MdSkipPrevious } from "react-icons/md";

interface Props {
    currentPage: number;
    totalPages: number;
    prevPage: number;
    nextPage: number;

    hasPrevPage: boolean;
    hasNextPage: boolean;
    setPage: (page: number) => void
}

const Pagination = ({ currentPage, totalPages, prevPage, nextPage, hasPrevPage, hasNextPage, setPage }: Props) => {
    const buttonStyle = "hover:scale-125 cursor-pointer transition ease-in-out hover:text-indigo-600"
    const numbers = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (

        <div className="bg-red w-full h-8 flex flex-row justify-between items-center">
            <p className="font-semibold text-sm text-gray-300 ml-2">
                {`${currentPage} de ${totalPages} registros`}
            </p>

            <div className="h-full flex flex-row gap-2">
                <div className="bg-gray-300 rounded-2xl text-gray-500 px-3 w-fit h-full flex flex-row gap-2 justify-center items-center">

                    <div className="flex h-full items-center">
                        <button
                            className={buttonStyle}
                            title="Primera página"
                            onClick={() => setPage(1)}
                        >
                            <MdSkipPrevious size={22} />
                        </button>
                        <button
                            className={buttonStyle}
                            title="Página anterior"
                            onClick={() =>
                                hasPrevPage ? setPage(prevPage) : ''
                            }
                        >
                            <MdNavigateBefore size={20} />
                        </button>
                    </div>

                    <div className="flex flex-row h-full">
                        <button
                            className="bg-indigo-500 px-2 h-full text-gray-200 text-sm"
                        >
                            {currentPage}
                        </button>

                        <button
                            className="px-2 h-full text-sm"
                        >
                            {nextPage}
                        </button>
                    </div>

                    <div className="flex h-full items-center">
                        <button
                            title="Página siguiente"
                            className={buttonStyle}
                            onClick={() =>
                                hasNextPage ? setPage(nextPage) : ''
                            }
                        >
                            <MdNavigateNext size={20} />
                        </button>
                        <button
                            title="Última página"
                            className={buttonStyle}
                            onClick={() => setPage(totalPages)}
                        >
                            <MdSkipNext size={22} />
                        </button>
                    </div>


                </div>

                <select
                    value={currentPage}
                    onChange={(v) => setPage(Number(v.target.value))}
                    className="block inset-shadow w-full px-4 py-2 text-gray-700 bg-white rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                    {numbers.map((num) => (
                        <option key={num} value={num}>
                            {num}
                        </option>
                    ))}
                </select>

            </div>
        </div >
    )


}

export default Pagination;