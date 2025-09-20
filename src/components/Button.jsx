import React from 'react'

const variants = {
  primary: 'bg-primary text-white hover:bg-blue-700 shadow-sm',
  secondary: 'bg-gray-100 text-text-primary hover:bg-gray-200',
  outline: 'border border-border text-text-primary hover:bg-gray-50',
  destructive: 'bg-red-600 text-white hover:bg-red-700',
  ghost: 'text-text-secondary hover:text-text-primary hover:bg-gray-50',
  accent: 'bg-accent text-white hover:bg-green-600'
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2',
  lg: 'px-6 py-3 text-lg'
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 rounded-lg font-medium 
        transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary/20
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}