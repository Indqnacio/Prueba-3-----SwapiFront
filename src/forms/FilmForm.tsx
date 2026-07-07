import { Formik, Form } from 'formik';
import TextField from '../components/TextField';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/api';
import { ImSpinner7 } from "react-icons/im";
import { useModal } from '@ebay/nice-modal-react';
import toast from 'react-hot-toast';
import { filmSchema, type Film } from '../schemas/FilmSchema';

interface Props {
    type: "edit" | "create" | "view",
    data?: Film
}

const FilmForm = ({ type = "view", data }: Props) => {
    const modal = useModal();

    const queryClient = useQueryClient();

    const initialValues = {
        title: data?.title || '',
        director: data?.director || '',
        producer: data?.producer || '',
    }

    // Crear o editar película
    const { isPending, mutateAsync: film } = useMutation({
        mutationFn: async (formData: Film) => {
            let resData;

            if (type === "create") {
                resData = await api.post('/films', formData)
            } else {
                resData = await api.put(`/films/${data._id}`, formData)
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
                toast.promise(film(v), {
                    loading: 'Cargando...',
                    success: '¡Listo!',
                    error: 'Error en la consulta',
                })
            }}
            validationSchema={filmSchema}
        >
            {({ isValid, errors }) => (
                <Form className='flex flex-col gap-2'>
                    <TextField disabled={type === "view"} name='title' title='Título' placeholder='A New Hope' hasError={errors.title ? true : false} />
                    <TextField disabled={type === "view"} name='director' title='Director' placeholder='George Lucas' hasError={errors.director ? true : false} />
                    <TextField disabled={type === "view"} name='producer' title='Productor' placeholder='Gary Kurtz' hasError={errors.producer ? true : false} />

                    {
                        type !== "view" && (
                            <div className='w-full flex justify-center items-center'>
                                <button
                                    disabled={!isValid || isPending}
                                    className={`bg-indigo-500 font-semibold text-white rounded p-2 cursor-pointer
                            hover:scale-105 transition disabled:bg-gray-400 disabled:cursor-no-drop disabled:scale-100 mt-4 `}
                                >
                                    {isPending ? <ImSpinner7 className='animate-spin' size={22} /> : type === "create" ? "Crear película" : "Editar película"}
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

export default FilmForm;