import * as yup from 'yup';

export const planetSchema = yup.object({
    _id: yup
        .string()
        .optional(),
    name: yup
        .string()
        .required("El nombre es obligatorio")
        .min(1, "Debe tener al menos 1 caracter."),
    diameter: yup
        .string(),
    rotation_period: yup
        .string(),
    orbital_period: yup
        .string(),
    gravity: yup
        .string(),
    population: yup
        .string(),
    climate: yup
        .string(),
    terrain: yup
        .string(),
    surface_water: yup
        .string(),

});

export type Planet = yup.InferType<typeof planetSchema>;
