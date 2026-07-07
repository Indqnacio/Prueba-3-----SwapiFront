import * as yup from 'yup';

export const characterSchema = yup.object({
    _id: yup
        .string()
        .optional(),
    name: yup
        .string()
        .required("El nombre es obligatorio")
        .min(1, "Debe tener al menos 1 caracter."),
    birth_year: yup
        .string(),
    eye_color: yup
        .string(),
    gender: yup
        .string(),
    hair_color: yup
        .string(),
    height: yup
        .string(),
    skin_color: yup
        .string(),
    homeworld: yup
        .string(),
    mass: yup
        .string(),
    films: yup
        .array()
        .of(yup.string()),
    species: yup
        .array()
        .of(yup.string()),
    starships: yup
        .array()
        .of(yup.string()),
    vehicles: yup
        .array()
        .of(yup.string()),

});

export type Character = yup.InferType<typeof characterSchema>;
