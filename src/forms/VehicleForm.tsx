import { Formik, Form } from 'formik';
import TextField from '../components/TextField';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/api';
import { ImSpinner7 } from "react-icons/im";
import { useModal } from '@ebay/nice-modal-react';
import toast from 'react-hot-toast';
import { type Starship } from '../schemas/StarshipSchema';
import { vehicleSchema, type Vehicle } from '../schemas/VehiclesSchema';

interface Props {
    type: "edit" | "create" | "view",
    data?: Vehicle
}

const VehicleForm = ({ type = "view", data }: Props) => {
    const modal = useModal();

    const queryClient = useQueryClient();

    const initialValues = {
        name: data?.name || '',
        model: data?.model || '',
        vehicle_class: data?.vehicle_class || '',
        length: data?.length || '',
        passengers: data?.passengers || '',
        max_atmosphering_speed: data?.max_atmosphering_speed || '',
        cargo_capacity: data?.cargo_capacity || '',
        consumables: data?.consumables || '',
    }

    // Crear o editar nave
    const { isPending, mutateAsync: vehicle } = useMutation({
        mutationFn: async (formData: Starship) => {
            let resData;

            if (type === "create") {
                resData = await api.post('/vehicles', formData)
            } else {
                resData = await api.put(`/vehicles/${data._id}`, formData)
            }
            queryClient.invalidateQueries({ queryKey: ['vehicles'] });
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
                toast.promise(vehicle(v), {
                    loading: 'Cargando...',
                    success: '¡Listo!',
                    error: 'Error en la consulta',
                })
            }}
            validationSchema={vehicleSchema}
        >
            {({ isValid, errors }) => (
                <Form className='flex flex-col gap-2'>
                    <TextField disabled={type === "view"} name='name' title='Name' placeholder='CR90 corvette' hasError={errors.name ? true : false} />
                    <TextField disabled={type === "view"} name='model' title='Modelo' placeholder='CR90 corvette' hasError={errors.model ? true : false} />
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='vehicle_class' title='Clase' placeholder='corvette' hasError={errors.vehicle_class ? true : false} />
                        <TextField disabled={type === "view"} name='length' title='Tamaño' placeholder='150' hasError={errors.length ? true : false} />
                    </div>
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='passengers' title='Número de pasajeros' placeholder='600' hasError={errors.passengers ? true : false} />
                        <TextField disabled={type === "view"} name='max_atmosphering_speed' title='Máxima velocidad atmosférica' placeholder='950' hasError={errors.max_atmosphering_speed ? true : false} />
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

export default VehicleForm;