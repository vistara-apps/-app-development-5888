import React from 'react'

export function Input({ className = '', ...props }) {
  return (
    <input
      className={`
        w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary
        placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/20
        focus:border-primary transition-colors duration-150
        ${className}
      `}
      {...props}
    />
  )
}