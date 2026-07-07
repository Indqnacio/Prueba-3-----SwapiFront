import * as yup from 'yup';

export const speciesSchema = yup.object({
    _id: yup
        .string()
        .optional(),
    name: yup
        .string()
        .required("El nombre es obligatorio")
        .min(1, "Debe tener al menos 1 caracter."),
    classification: yup
        .string(),
    designation: yup
        .string(),
    average_height: yup
        .string(),
    average_lifespan: yup
        .string(),
    eye_colors: yup
        .string(),
    hair_colors: yup
        .string(),
    skin_colors: yup
        .string(),
    language: yup
        .string(),
    homeworld: yup
        .string(),

});

export type Specie = yup.InferType<typeof speciesSchema>;
