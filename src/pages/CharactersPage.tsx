import { BsFillPeopleFill } from "react-icons/bs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/api";
import TitleBar from "../components/Titlebar";
import SearchBar from "../components/Searchbar";
import { useState } from "react";
import type { Character } from "../schemas/CharactersSchema";
import { FaRegEye } from "react-icons/fa6";
import { MdOutlineEdit } from "react-icons/md";
import { GoTrash } from "react-icons/go";
import Pagination from "../components/Pagination";
import NiceModal from "@ebay/nice-modal-react";
import CharacterForm from "../forms/CharacterForm";
import Modal from "../components/Modal";
import toast from "react-hot-toast";
import Swal from 'sweetalert2';
import { useDebounce } from 'use-debounce';


const CharactersPage = () => {
    const [input, setInputValue] = useState('');
    const [page, setPage] = useState(1)
    const TITLES = ['Nombre', 'Año de nacimiento', 'Género', 'Altura (cm)', 'Peso (kg)']
    const queryClient = useQueryClient();

    const thStyle = "text-white font-semibold px-2 py-3 truncate text-center"
    const tdStyle = "p-2 text-center font-semibold text-gray-700"
    NiceModal.register('New-Character-Modal', Modal, { title: "Crear nuevo personaje", children: <CharacterForm type="create" />, icon: <BsFillPeopleFill size={25} /> });

    const [debouncedInput] = useDebounce(input, 500);

    const { data } = useQuery({
        queryKey: ['characters', page, debouncedInput],
        queryFn: async () => {
            const res = await api.get(`/people/?search=${input}&page=${page}`);
            return res.data.data;
        }
    })

    const getGender = (gender: string | undefined) => {
        switch (gender) {
            case "male":
                return "Masculino"
                break;
            case "female":
                return "Femenino"
                break;
            case "n/a":
                return "N/A"
                break;
            default:
                return gender;
                break;
        }

    }

    // Eliminar
    const { mutate: deleteCharacter } = useMutation({
        mutationFn: async (id: string) => {
            const resData = await api.delete(`/people/${id}`)
            queryClient.invalidateQueries({ queryKey: ['characters'] });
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
            <TitleBar title="Personajes" modalId="New-Character-Modal" icon={<BsFillPeopleFill size={25} />} />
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
                                {data?.docs.map((fila: Character, index: number) => (
                                    <tr key={fila._id} className="hover:bg-gray-50 transition-colors">
                                        <td className={tdStyle}>{index + 1}</td>
                                        <td className={tdStyle}>{fila.name}</td>
                                        <td className={tdStyle}>{fila.mass === 'unknown' ? "Desconocido" : fila.birth_year}</td>
                                        <td className={tdStyle}>{getGender(fila?.gender)}</td>
                                        <td className={tdStyle}>{`${fila.height} cm`}</td>
                                        <td className={tdStyle}>{fila.mass === 'unknown' ? "Desconocido" : `${fila.mass} kg`}</td>
                                        <td className="flex flex-row p-2 gap-2 w-full h-full justify-center items-center ">
                                            <button
                                                title="Ver"
                                                className={`bg-indigo-500/20 rounded text-indigo-500 
                                                    p-1 cursor-pointer hover:scale-105 hover:bg-indigo-500 
                                                    hover:text-white transition ease-in-out duration-200`}
                                                onClick={() => {
                                                    NiceModal.show(Modal, { title: "Detalle del personaje", children: <CharacterForm type="view" data={fila} />, icon: <BsFillPeopleFill size={25} /> })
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
                                                    NiceModal.show(Modal, { title: "Editar personaje", children: <CharacterForm type="edit" data={fila} />, icon: <BsFillPeopleFill size={25} /> })
                                                }}
                                            >
                                                <MdOutlineEdit />
                                            </button>
                                            <button
                                                title="Eliminar"
                                                className={`bg-red-500/20 rounded text-red-500 
                                                    p-1 cursor-pointer hover:scale-105 hover:bg-red-500 
                                                    hover:text-white transition ease-in-out duration-200`}
                                                onClick={() => handleDelete(fila._id != undefined ? fila._id : '')}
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

export default CharactersPage;