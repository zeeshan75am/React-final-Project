import React from 'react'

const Button = ({
  children,
  type = "button",
  bgColor = "bg-red-600",
  textColor = "text-white",
  className = "",
  ...props
}) => {
  return (
    <button
      type={type}
      className={`
        px-4 
        py-2 
        rounded-lg 
        ${bgColor} 
        ${textColor} 
        hover:opacity-80 
        active:scale-95 
        transition-all 
        duration-200 
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button