import Select from 'react-select';
import makeAnimated from 'react-select/animated';

interface Props {
    data: object[],
    valueKey?: string,
    labelKey: string,
    hasError: boolean,
    name: string,
    title: string,
    handleChange: (v: any) => void,
    values?: any,
    disabled?: boolean
}

const MultiSelect = ({ data, valueKey = "_id", labelKey = "name", hasError, name, title, handleChange, values, disabled }: Props) => {
    const animatedComponents = makeAnimated();
    const options: object[] = data ? data.map((d) => ({
        value: d[valueKey],
        label: d[labelKey]
    })) : [];

    return (

        <div className='flex flex-col w-full'>
            <label htmlFor={name} className={`font-bold text-indigo-500 ${hasError ? "text-red-500" : ''}`}>{title}</label>
            <Select
                closeMenuOnSelect={false}
                components={animatedComponents}
                isMulti
                isDisabled={disabled}
                value={options.filter((opt: any) => values?.includes(opt.value))}
                options={options}
                onChange={handleChange}
                classNames={{
                    control: (state) =>
                        `p-1 rounded-lg bg-gray-100 inset-shadow text-gray-500 p-2 cursor-pointer transition-all cursor-pointer ${state.isFocused ? 'ring-2 ring-indigo-500' : ''
                        }`,
                    menu: () => 'mt-2 border border-gray-200 rounded shadow-lg bg-white',
                    option: (state) =>
                        `px-4 py-2 cursor-pointer text-sm ${state.isSelected
                            ? 'bg-indigo-500 text-white'
                            : state.isFocused
                                ? 'bg-indigo-100 text-indigo-900'
                                : 'text-gray-700'
                        }`,
                    singleValue: () => 'text-gray-900',
                    multiValue: () => 'bg-indigo-100 text-indigo-800 rounded-md m-0.5 flex items-center overflow-hidden',
                    multiValueLabel: () => 'px-2 py-0.5 text-xs font-medium',
                    multiValueRemove: () =>
                        'px-1.5 py-0.5 hover:bg-indigo-200 hover:text-indigo-900 text-indigo-600 transition-colors cursor-pointer',
                    valueContainer: () => 'gap-1 flex flex-wrap',
                    placeholder: () => 'text-gray-400 text-sm pl-1',
                }}
                unstyled
            />
        </div>
    )
}

export default MultiSelect;