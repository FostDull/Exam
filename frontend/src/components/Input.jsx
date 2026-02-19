import React from 'react';

const Input = ({ label, name, type = 'text', value, onChange, error, placeholder }) => {
  return (
    <div className="flex flex-col gap-1.5 mb-4 group">
      {label && (
        <label 
          htmlFor={name} 
          className="text-sm font-medium text-gray-600 transition-colors duration-200"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-4 py-3 bg-white border rounded-lg outline-none transition-all
            ${error 
              ? 'border-red-500 focus:border-red-600' 
              : 'border-gray-300 focus:border-indigo-600'
            }
            text-slate-900 placeholder:text-gray-400
          `}
        />
        {error && (
          <span className="text-xs text-red-500 mt-1 ml-1">
            {error}
          </span>
        )}
      </div>
    </div>

  );
};

export default Input;
