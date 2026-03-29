import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  onClick, 
  className = '',
  disabled = false 
}) => {
  const baseStyles = 'font-semibold rounded-lg transition focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-500',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
  };
  
  const sizes = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-4 py-3 sm:px-6', // Changed: Mobile has less horizontal padding
    large: 'px-6 py-4 text-lg sm:px-8', // Changed: Responsive padding
  };
  
  return (
    <button
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${sizes[size]} 
        ${className} 
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        w-full sm:w-auto text-sm sm:text-base // Added: Mobile full width, smaller text
      `}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;