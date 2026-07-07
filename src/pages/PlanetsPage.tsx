import NiceModal from "@ebay/nice-modal-react";
import { BsFillPeopleFill } from "react-icons/bs";
import { FaRegEye } from "react-icons/fa6";
import { GoTrash } from "react-icons/go";
import { MdOutlineEdit } from "react-icons/md";
import { RiFilmFill } from "react-icons/ri";
import Modal from "../components/Modal";
import Pagination from "../components/Pagination";
import SearchBar from "../components/Searchbar";
import TitleBar from "../components/Titlebar";
import FilmForm from "../forms/FilmForm";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { api } from "../api/api";
import type { Planet } from "../schemas/PlanetsSchema";
import PlanetForm from "../forms/PlanetForm";
import { IoPlanetSharp } from "react-icons/io5";

const PlanetsPage = () => {
    const [, setInputValue] = useState('');
    const [page, setPage] = useState(1)
    const TITLES = ['Nombre', 'Diámetro', 'Periodo de rotación', 'Periodo orbital', "Gravedad"]
    const queryClient = useQueryClient();

    const thStyle = "text-white font-semibold px-2 py-3 truncate text-center"
    const tdStyle = "p-2 text-center font-semibold text-gray-700"

    NiceModal.register('New-Planet-Modal', Modal, { title: "Crear nuevo planeta", children: <PlanetForm type="create" />, icon: <RiFilmFill size={25} /> });


    const { data } = useQuery({
        queryKey: ['planets', page],
        queryFn: async () => {
            const res = await api.get(`/planets/?page=${page}`);
            return res.data.data;
        }
    })

    // Eliminar
    const { mutate: deleteCharacter } = useMutation({
        mutationFn: async (id: string) => {
            const resData = await api.delete(`/planets/${id}`)
            queryClient.invalidateQueries({ queryKey: ['planets'] });
            return resData.data;
        },
        onError: () => { toast.error("Error al eliminar") },
        onSuccess: () => { toast.success("Eliminado correctamente") }
    })

    const handleDelete = (id: string) => {
        Swal.fire({
            title: "¿Segur(a) que desea eliminar?",
            showDenyButton: true,
            showCancelButton: false,
            confirmButtonText: "Eliminar",
            confirmButtonColor: '#fb2c36',
            denyButtonColor: "#432dd7",
            denyButtonText: `Cancelar`
        }).then((result) => {
            if (result.isConfirmed) deleteCharacter(id);
        });
    }

    return (
        <div className="flex flex-1 flex-col gap-4 h-full rounded-lg shadow p-5 ">
            <TitleBar title="Planetas" modalId="New-Planet-Modal" icon={<IoPlanetSharp size={25} />} />
            <div className="w-full h-full rounded-lg shadow p-2 flex flex-col gap-4">
                <div className="w-full flex justify-end">
                    <div className="w-full md:max-w-90 mt-2">
                        <SearchBar getValue={setInputValue} />
                    </div>
                </div>

                <div className="h-full rounded-lg">
                    <div className="overflow-x-auto rounded-t-lg">
                        <table className="min-w-full divide-y divide-gray-200 text-left text-sm ">
                            <thead className="bg-indigo-700">
                                <tr>
                                    <th className={`${thStyle} flex justify-center`}>No.</th>
                                    {TITLES.map((t: string) => (
                                        <th className={thStyle}>{t}</th>
                                    ))}
                                    <th className={`${thStyle} flex justify-center`}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200 ">
                                {data?.docs.map((fila: Planet, index: number) => (
                                    <tr key={fila._id} className="hover:bg-gray-50 transition-colors">
                                        <td className={tdStyle}>{index + 1}</td>
                                        <td className={tdStyle}>{fila.name}</td>
                                        <td className={tdStyle}>{fila.diameter === 'unknown' ? "Desconocido" : fila.diameter}</td>
                                        <td className={tdStyle}>{fila.rotation_period === 'unknown' ? "Desconocido" : fila.rotation_period}</td>
                                        <td className={tdStyle}>{fila.orbital_period}</td>
                                        <td className={tdStyle}>{fila.gravity}</td>
                                        {/* <td className={tdStyle}>{fila.population}</td>
                                        <td className={tdStyle}>{fila.climate}</td>
                                        <td className={tdStyle}>{fila.terrain}</td>
                                        <td className={tdStyle}>{fila.surface_water}</td> */}

                                        <td className="flex flex-row p-2 gap-2 w-full h-full justify-center items-center ">
                                            <button
                                                title="Ver"
                                                className={`bg-indigo-500/20 rounded text-indigo-500 
                                                    p-1 cursor-pointer hover:scale-105 hover:bg-indigo-500 
                                                    hover:text-white transition ease-in-out duration-200`}
                                                onClick={() => {
                                                    NiceModal.show(Modal, { title: "Detalle de la planeta", children: <PlanetForm type="view" data={fila} />, icon: <IoPlanetSharp size={25} /> })
                                                }}
                                            >
                                                <FaRegEye />
                                            </button>
                                            <button
                                                title="Editar"
                                                className={`bg-violet-500/20 rounded text-violet-500 
                                                    p-1 cursor-pointer hover:scale-105 hover:bg-indigo-500 
                                                    hover:text-white transition ease-in-out duration-200`}
                                                onClick={() => {
                                                    NiceModal.show(Modal, { title: "Editar planeta", children: <PlanetForm type="edit" data={fila} />, icon: <IoPlanetSharp size={25} /> })
                                                }}
                                            >
                                                <MdOutlineEdit />
                                            </button>
                                            <button
                                                title="Eliminar"
                                                className={`bg-red-500/20 rounded text-red-500 
                                                    p-1 cursor-pointer hover:scale-105 hover:bg-red-500 
                                                    hover:text-white transition ease-in-out duration-200`}
                                                onClick={() => handleDelete(fila._id)}
                                            >
                                                <GoTrash />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Paginación */}
                <Pagination
                    setPage={setPage}
                    currentPage={data?.page}
                    totalPages={data?.totalPages}
                    prevPage={data?.prevPage}
                    nextPage={data?.nextPage}
                    hasPrevPage={data?.hasPrevPage}
                    hasNextPage={data?.hasNextPage}
                />
            </div >
        </div >
    )

}


export default PlanetsPage;