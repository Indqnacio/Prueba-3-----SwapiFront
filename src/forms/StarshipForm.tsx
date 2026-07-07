import { Formik, Form } from 'formik';
import TextField from '../components/TextField';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/api';
import { ImSpinner7 } from "react-icons/im";
import { useModal } from '@ebay/nice-modal-react';
import toast from 'react-hot-toast';
import { starshipSchema, type Starship } from '../schemas/StarshipSchema';

interface Props {
    type: "edit" | "create" | "view",
    data?: Starship
}

const StarshipForm = ({ type = "view", data }: Props) => {
    const modal = useModal();

    const queryClient = useQueryClient();

    const initialValues = {
        name: data?.name || '',
        model: data?.model || '',
        starship_class: data?.starship_class || '',
        length: data?.length || '',
        passengers: data?.passengers || '',
        max_atmosphering_speed: data?.max_atmosphering_speed || '',
        hyperdrive_rating: data?.hyperdrive_rating || '',
        MGLT: data?.MGLT || '',
        cargo_capacity: data?.cargo_capacity || '',
        consumables: data?.consumables || '',
    }

    // Crear o editar nave
    const { isPending, mutateAsync: starship } = useMutation({
        mutationFn: async (formData: Starship) => {
            let resData;

            if (type === "create") {
                resData = await api.post('/starships', formData)
            } else {
                resData = await api.put(`/starships/${data._id}`, formData)
            }
            queryClient.invalidateQueries({ queryKey: ['starships'] });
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
                toast.promise(starship(v), {
                    loading: 'Cargando...',
                    success: '¡Listo!',
                    error: 'Error en la consulta',
                })
            }}
            validationSchema={starshipSchema}
        >
            {({ isValid, errors }) => (
                <Form className='flex flex-col gap-2'>
                    <TextField disabled={type === "view"} name='name' title='Name' placeholder='CR90 corvette' hasError={errors.name ? true : false} />
                    <TextField disabled={type === "view"} name='model' title='Modelo' placeholder='CR90 corvette' hasError={errors.model ? true : false} />
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='starship_class' title='Clase' placeholder='corvette' hasError={errors.starship_class ? true : false} />
                        <TextField disabled={type === "view"} name='length' title='Tamaño' placeholder='150' hasError={errors.length ? true : false} />
                    </div>
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='passengers' title='Número de pasajeros' placeholder='600' hasError={errors.passengers ? true : false} />
                        <TextField disabled={type === "view"} name='max_atmosphering_speed' title='Máxima velocidad atmosférica' placeholder='950' hasError={errors.max_atmosphering_speed ? true : false} />
                    </div>
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='hyperdrive_rating' title='Rango de hiperimpulsor' placeholder='2.0' hasError={errors.hyperdrive_rating ? true : false} />
                        <TextField disabled={type === "view"} name='MGLT' title='MGLT' placeholder='60' hasError={errors.MGLT ? true : false} />
                    </div>

                    <TextField disabled={type === "view"} name='cargo_capacity' title='Capacidad de carga (kg)' placeholder='3000000' hasError={errors.cargo_capacity ? true : false} />
                    <TextField disabled={type === "view"} name='consumables' title='Tiempo máximo de consumibles' placeholder='1 year' hasError={errors.consumables ? true : false} />



                    {
                        type !== "view" && (
                            <div className='w-full flex justify-center items-center'>
                                <button
                                    disabled={!isValid || isPending}
                                    className={`bg-indigo-500 font-semibold text-white rounded p-2 cursor-pointer
                            hover:scale-105 transition disabled:bg-gray-400 disabled:cursor-no-drop disabled:scale-100 mt-4 `}
                                >
                                    {isPending ? <ImSpinner7 className='animate-spin' size={22} /> : type === "create" ? "Crear nave" : "Editar nave"}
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

export default StarshipForm;