import React, { useId } from 'react'

function Select(
  {
    options,
    label,
    className = '',
    ...props
  },
  ref
) {
  const id = useId()

  return (
    <div className="w-full">

      {label && (
        <label htmlFor={id} className="inline-block mb-1 pl-1 loihbjnhoij font-medium text-black">
          {label}
        </label>
      )}

      <select
        {...props}
        id={id}
        ref={ref}
        className={`
          px-3 py-3 
          rounded-lg 
          bg-white 
          text-black 
          outline-none 
          w-full 

          border-[1.5px] border-black/60 
          shadow-sm 

          focus:border-black 
          focus:shadow-md 

          transition-all duration-200 

          ${className}
        `}
      >
        {options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

    </div>
  )
}

export default React.forwardRef(Select)