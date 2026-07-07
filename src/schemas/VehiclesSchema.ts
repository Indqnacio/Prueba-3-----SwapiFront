import * as yup from 'yup';

export const vehicleSchema = yup.object({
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
    vehicle_class: yup
        .string(),
    length: yup
        .string(),
    passengers: yup
        .string(),
    max_atmosphering_speed: yup
        .string(),
    cargo_capacity: yup
        .string(),
    consumables: yup
        .string(),

});

export type Vehicle = yup.InferType<typeof vehicleSchema>;
