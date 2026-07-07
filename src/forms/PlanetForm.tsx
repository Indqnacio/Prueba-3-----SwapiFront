import { Formik, Form } from 'formik';
import TextField from '../components/TextField';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/api';
import { ImSpinner7 } from "react-icons/im";
import { useModal } from '@ebay/nice-modal-react';
import toast from 'react-hot-toast';
import { filmSchema } from '../schemas/FilmSchema';
import type { Planet } from '../schemas/PlanetsSchema';

interface Props {
    type: "edit" | "create" | "view",
    data?: Planet
}

const PlanetForm = ({ type = "view", data }: Props) => {
    const modal = useModal();

    const queryClient = useQueryClient();

    const initialValues = {
        name: data?.name || '',
        diameter: data?.diameter || '',
        rotation_period: data?.rotation_period || '',
        orbital_period: data?.orbital_period || '',
        gravity: data?.gravity || '',
        population: data?.population || '',
        climate: data?.climate || '',
        terrain: data?.terrain || '',
        surface_water: data?.surface_water || ''
    }

    // Crear o editar planeta
    const { isPending, mutateAsync: planet } = useMutation({
        mutationFn: async (formData: Planet) => {
            let resData;
            if (type === "create") {
                resData = await api.post('/planets', formData)
            } else {
                resData = await api.put(`/planets/${data._id}`, formData)
            }
            queryClient.invalidateQueries({ queryKey: ['films'] });
            return resData.data;
        },
        onSuccess: () => {
            modal.hide();
        }
    })

    return (
        <Formik
            initialValues={initialValues}
            onSubmit={(v) => {
                toast.promise(planet(v), {
                    loading: 'Cargando...',
                    success: '¡Listo!',
                    error: 'Error en la consulta',
                })
            }}
            validationSchema={filmSchema}
        >
            {({ isValid, errors }) => (
                <Form className='flex flex-col gap-2'>
                    <TextField disabled={type === "view"} name='name' title='Nombre' placeholder='Tatooine' hasError={errors.name ? true : false} />
                    <TextField disabled={type === "view"} name='diameter' title='Diámetro' placeholder='10465' hasError={errors.diameter ? true : false} />
                    <TextField disabled={type === "view"} name='rotation_period' title='Periodo de rotación' placeholder='23' hasError={errors.rotation_period ? true : false} />
                    <TextField disabled={type === "view"} name='orbital_period' title='Periodo orbital' placeholder='304' hasError={errors.orbital_period ? true : false} />
                    <TextField disabled={type === "view"} name='gravity' title='Gravedad' placeholder='1 standard' hasError={errors.gravity ? true : false} />
                    <TextField disabled={type === "view"} name='population' title='Población' placeholder='200000' hasError={errors.population ? true : false} />
                    <TextField disabled={type === "view"} name='climate' title='Clima' placeholder='arit' hasError={errors.climate ? true : false} />
                    <TextField disabled={type === "view"} name='terrain' title='Terreno' placeholder='desert' hasError={errors.terrain ? true : false} />
                    <TextField disabled={type === "view"} name='surface_water' title='Superficie del agua' placeholder='1' hasError={errors.surface_water ? true : false} />

                    {
                        type !== "view" && (
                            <div className='w-full flex justify-center items-center'>
                                <button
                                    disabled={!isValid || isPending}
                                    className={`bg-indigo-500 font-semibold text-white rounded p-2 cursor-pointer
                            hover:scale-105 transition disabled:bg-gray-400 disabled:cursor-no-drop disabled:scale-100 mt-4 `}
                                >
                                    {isPending ? <ImSpinner7 className='animate-spin' size={22} /> : type === "create" ? "Crear planeta" : "Editar planeta"}
                                </button>
                            </div>
                        )
                    }

                    {/* {JSON.stringify(errors)} */}

                </Form>
            )}
        </Formik>
    )
}

export default PlanetForm;