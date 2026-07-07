import { Formik, Form } from 'formik';
import { characterSchema, type Character } from '../schemas/CharactersSchema';
import TextField from '../components/TextField';
import SingleSelect from '../components/SingleSelect';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/api';
import MultiSelect from '../components/MultiSelect';
import { ImSpinner7 } from "react-icons/im";
import { useModal } from '@ebay/nice-modal-react';
import toast from 'react-hot-toast';

interface Props {
    type: "edit" | "create" | "view",
    data?: Character
}

const CharacterForm = ({ type = "view", data }: Props) => {
    const modal = useModal();

    const queryClient = useQueryClient();

    // Obtener los datos de los selects
    const { data: planets } = useQuery({
        queryKey: ['planets'],
        queryFn: async () => {
            const data = await api.get('/planets/simple')
            return data.data;
        }
    })

    const { data: films } = useQuery({
        queryKey: ['films'],
        queryFn: async () => {
            const data = await api.get('/films/simple')
            return data.data;
        }
    })

    const { data: species } = useQuery({
        queryKey: ['species'],
        queryFn: async () => {
            const data = await api.get('/species/simple')
            return data.data;
        }
    })

    const { data: starships } = useQuery({
        queryKey: ['starships'],
        queryFn: async () => {
            const data = await api.get('/starships/simple')
            return data.data;
        }
    })

    const { data: vehicles } = useQuery({
        queryKey: ['vehicles'],
        queryFn: async () => {
            const data = await api.get('/vehicles/simple')
            return data.data.data;
        }
    })

    let initialValues = {
        name: data?.name,
        birth_year: data?.birth_year || '',
        eye_color: data?.eye_color || '',
        gender: data?.gender || '',
        hair_color: data?.hair_color || '',
        height: data?.height || '',
        skin_color: data?.skin_color || '',
        mass: data?.mass || '',
        films: data?.films || [],
        species: data?.species || [],
        starships: data?.starships || [],
        vehicles: data?.vehicles || [],
        homeworld: data?.homeworld || ''
    }


    //había un error con el homeworld por eso lo agrego asi
    if (type === "create") {
        initialValues = {
            name: '',
            birth_year: '',
            eye_color: '',
            gender: '',
            hair_color: '',
            height: '',
            skin_color: '',
            mass: '',
            films: [],
            species: [],
            starships: [],
            vehicles: []
        }
    }

    // Crear o editar personaje
    const { isPending, mutateAsync: character } = useMutation({
        mutationFn: async (formData: Character) => {
            let resData;
            if (type === "create") {
                resData = await api.post('/people', formData)
            } else {
                resData = await api.put(`/people/${data._id}`, formData)
            }
            queryClient.invalidateQueries({ queryKey: ['characters'] });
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
                toast.promise(character(v), {
                    loading: 'Cargando...',
                    success: '¡Listo!',
                    error: 'Error en la consulta',
                })
            }}
            validationSchema={characterSchema}
        >
            {({ isValid, errors, setFieldValue, values }) => (
                <Form className='flex flex-col gap-2'>
                    <TextField disabled={type === "view"} name='name' title='Nombre' placeholder='Chris' hasError={errors.name ? true : false} />
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='birth_year' title='Año de nacimiento' placeholder='19 BBY' hasError={errors.birth_year ? true : false} />
                        <TextField disabled={type === "view"} name='gender' title='Género' placeholder='Male' hasError={errors.gender ? true : false} />
                    </div>
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='eye_color' title='Color de ojos' placeholder='Brown' hasError={errors.eye_color ? true : false} />
                        <TextField disabled={type === "view"} name='hair_color' title='Color de cabello' placeholder='Blue' hasError={errors.hair_color ? true : false} />
                    </div>
                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='height' title='Altura (cm)' placeholder='175' hasError={errors.height ? true : false} />
                        <TextField disabled={type === "view"} name='mass' title='Peso (kg)' placeholder='90' hasError={errors.mass ? true : false} />
                    </div>

                    <div className='flex flex-row gap-2'>
                        <TextField disabled={type === "view"} name='skin_color' title='Color de piel' placeholder='Brown' hasError={errors.skin_color ? true : false} />
                        <SingleSelect disabled={type === "view"} value={values.homeworld} name='homeworld' title='Planeta natal' labelKey='name' hasError={false} data={planets} handleChange={(v) => v.value === '' ? '' : setFieldValue("homeworld", v.value, true)} />
                    </div>

                    <MultiSelect disabled={type === "view"} values={values.films} name='films' title='Películas' labelKey='title' hasError={false} data={films} handleChange={(v) => setFieldValue("films", v.map((v => v.value)))} />
                    <MultiSelect disabled={type === "view"} values={values.species} name='species' title='Especies' labelKey='name' hasError={false} data={species} handleChange={(v) => setFieldValue("species", v.map((v => v.value)))} />
                    <MultiSelect disabled={type === "view"} values={values.starships} name='starships' title='Naves espaciales' labelKey='name' hasError={false} data={starships} handleChange={(v) => setFieldValue("starships", v.map((v => v.value)))} />
                    <MultiSelect disabled={type === "view"} values={values.vehicles} name='vehicles' title='Vehículos' labelKey='name' hasError={false} data={vehicles} handleChange={(v) => setFieldValue("vehicles", v.map((v => v.value)))} />

                    {
                        type !== "view" && (
                            <div className='w-full flex justify-center items-center'>
                                <button
                                    disabled={!isValid || isPending}
                                    className={`bg-indigo-500 font-semibold text-white rounded p-2 cursor-pointer
                            hover:scale-105 transition disabled:bg-gray-400 disabled:cursor-no-drop disabled:scale-100 mt-4 `}
                                >
                                    {isPending ? <ImSpinner7 className='animate-spin' size={22} /> : type === "create" ? "Crear personaje" : "Editar Personaje"}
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

export default CharacterForm;