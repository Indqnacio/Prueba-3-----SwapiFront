import * as yup from 'yup';

export const starshipSchema = yup.object({
    _id: yup
        .string()
        .optional(),
    name: yup
        .string()
        .required("El nombre es obligatorio")
        .min(1, "Debe tener al menos 1 caracter."),
    model: yup
        .string()
        .required("El modelo es obligatorio")
        .min(1, "Debe tener al menos 1 caracter."),
    starship_class: yup
        .string(),
    length: yup
        .string(),
    passengers: yup
        .string(),
    max_atmosphering_speed: yup
        .string(),
    hyperdrive_rating: yup
        .string(),
    MGLT: yup
        .string(),
    cargo_capacity: yup
        .string(),
    consumables: yup
        .string(),

});

export type Starship = yup.InferType<typeof starshipSchema>;
