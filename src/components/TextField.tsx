import { ErrorMessage, Field } from "formik";

const TextField = ({ hasError, name, placeholder, title, disabled }: { hasError: boolean, name: string, placeholder: string, title: string, disabled?: boolean }) => {
    return (
        <div className='flex flex-col w-full'>
            <label htmlFor={name} className={`font-bold text-indigo-500 ${hasError ? "text-red-500" : ''}`}>{title}</label>
            <Field
                disabled={disabled}
                type="text"
                name={name}
                placeholder={placeholder}
                className={`inset-shadow bg-gray-100 rounded-lg h-10 p-2 focus:outline-2 focus:outline-indigo-500 ${hasError ? "border border-red-500 focus:outline-1 focus:outline-red-500" : ''}`}
            />
            <ErrorMessage className='text-red-500 font-semibold w-full text-center' name={name} component="div" />
        </div>
    )


}


export default TextField;