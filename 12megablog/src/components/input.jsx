import React, { forwardRef } from 'react'

const Input = forwardRef(function Input(
    { label, type = "text", className = "", ...props },
    ref
) {
    return (
        <div className="w-full">

            {label && (
                <label className="block mb-1 text-black font-medium">
                    {label}
                </label>
            )}

            <input
                type={type}
                ref={ref}
                className={`
                    w-full
                    px-4
                    py-2
                    rounded-lg
                    bg-white
                    text-black
                    border-[1.5px] border-black
                    outline-none
                    focus:shadow-md
                    transition-all duration-200
                    ${className}
                `}
                {...props}
            />
        </div>
    )
})

export default Input