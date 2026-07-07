import { Formik, Form } from 'formik';
import TextField from '../components/TextField';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/api';
import { ImSpinner7 } from "react-icons/im";
import { useModal } from '@ebay/nice-modal-react';
import toast from 'react-hot-toast';
import { speciesSchema, type Specie } from '../schemas/SpeciesSchema';
import SingleSelect from '../components/SingleSelect';

interface Props {
    type: "edit" | "create" | "view",
    data?: Specie
}

const SpecieForm = ({ type = "view", data }: Props) => {
    const modal = useModal();

    const queryClient = useQueryClient();


    let initialValues = {
        name: data?.name || '',
        classification: data?.classification || '',
        designation: data?.designation || '',
        average_height: data?.average_height || '',
        average_lifespan: data?.average_lifespan || '',
        eye_colors: data?.eye_colors || '',
        hair_colors: data?.hair_colors || '',
        skin_colors: data?.skin_colors || '',
        language: data?.language || '',
        homeworld: data?.homeworld || '',
    }

    if (type === "create") {
        initialValues = {
            name: '',
            classification: '',
            designation: '',
            average_height: '',
            average_lifespan: '',
            eye_colors: '',
            hair_colors: '',
            skin_colors: '',
            language: '',
        }
    }

    // Obtener los datos de los selects
    const { data: planets } = useQuery({
        queryKey: ['planets'],
        queryFn: async () => {
            const data = await api.get('/planets/simple')
            return data.data;
        }
    })

    // Crear o editar especie
    const { isPending, mutateAsync: species } = useMutation({
        mutationFn: async (formData: Specie) => {
            let resData;
            console.log(data?._id)
            console.log("entre2")
            if (type === "create") {
                resData = await api.post('/species', formData)
            } else {
                resData = await api.put(`/species/${data._id}`, formData)
            }
            queryClient.invalidateQueries({ queryKey: ['species'] });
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
                toast.promise(species(v), {
                    loading: 'Cargando...',
                    success: '¡Listo!',
                    error: 'Error en la consulta',
                })
            }}
            validationSchema={speciesSchema}
        >
            {({ isValid, errors, values, setFieldValue }) => (
                <Form className='flex flex-col gap-2'>
                    <TextField disabled={type === "view"} name='name' title='Nombre' placeholder='Human' hasError={errors.name ? true : false} />
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='classification' title='Clasificación' placeholder='mammal' hasError={errors.classification ? true : false} />
                        <TextField disabled={type === "view"} name='designation' title='Designación' placeholder='sentient' hasError={errors.designation ? true : false} />
                    </div>
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='average_height' title='Estatura promedio' placeholder='180' hasError={errors.average_height ? true : false} />
                        <TextField disabled={type === "view"} name='average_lifespan' title='Promedio de vida' placeholder='12' hasError={errors.average_lifespan ? true : false} />
                    </div>
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='eye_colors' title='Color de ojos' placeholder='Brown' hasError={errors.eye_colors ? true : false} />
                        <TextField disabled={type === "view"} name='hair_colors' title='Color de cabello' placeholder='Black' hasError={errors.hair_colors ? true : false} />
                    </div>
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='skin_colors' title='Color de piel' placeholder='Black' hasError={errors.skin_colors ? true : false} />
                        <TextField disabled={type === "view"} name='language' title='Lenguaje' placeholder='Galactic Basic' hasError={errors.language ? true : false} />
                    </div>
                    <SingleSelect disabled={type === "view"} value={values.homeworld} name='homeworld' title='Planeta natal' labelKey='name' hasError={false} data={planets} handleChange={(v) => v.value === '' ? '' : setFieldValue("homeworld", v.value, true)} />


                    {
                        type !== "view" && (
                            <div className='w-full flex justify-center items-center'>
                                <button
                                    type='submit'
                                    disabled={!isValid || isPending}
                                    className={`bg-indigo-500 font-semibold text-white rounded p-2 cursor-pointer
                            hover:scale-105 transition disabled:bg-gray-400 disabled:cursor-no-drop disabled:scale-100 mt-4 `}
                                >
                                    {isPending ? <ImSpinner7 className='animate-spin' size={22} /> : type === "create" ? "Crear especie" : "Editar especie"}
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

export default SpecieForm;