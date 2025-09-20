import React from 'react'

export function Card({ children, className = '', variant = 'default' }) {
  const baseClasses = 'bg-surface rounded-lg shadow-card'
  const variants = {
    default: 'p-6',
    contentOnly: 'p-0'
  }
  
  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </div>
  )
}