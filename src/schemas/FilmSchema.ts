import * as yup from 'yup';

export const filmSchema = yup.object({
    _id: yup
        .string()
        .optional(),
    title: yup
        .string()
        .required("El titulo es obligatorio")
        .min(1, "Debe tener al menos 1 caracter."),
    director: yup
        .string()
        .required("El director es obligatorio")
        .min(1, "Debe tener al menos 1 caracter."),
    producer: yup
        .string()
        .required("El productor es obligatorio")
        .min(1, "Debe tener al menos 1 caracter."),

});

export type Film = yup.InferType<typeof filmSchema>;
