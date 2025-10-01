import React from "react";

/**
 * Props untuk komponen CheckboxGroup
 * @typedef {Object} CheckboxGroupProps
 * @property {string} label - Label untuk checkbox group
 * @property {string} name - Nama field untuk form
 * @property {Array<{value: string, label: string}>} options - Array opsi checkbox
 * @property {Function} register - Function register dari react-hook-form
 */
const CheckboxGroup = ({ label, name, options, register }) => {
  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-5 my-4">
      <div className="mb-8">
        <label className="text-base font-light">{label}</label>
      </div>
      <div className="flex flex-col gap-4">
        {options.map((option) => (
          <div
            key={option.value}
            className="flex items-center gap-2 min-w-[200px]"
          >
            <input
              type="checkbox"
              id={`${name}-${option.value}`}
              value={option.value}
              {...register(name)}
              className="w-5 h-5 cursor-pointer accent-blue-600"
            />
            <label
              htmlFor={`${name}-${option.value}`}
              className="cursor-pointer hover:text-blue-600 transition-colors"
            >
              {option.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckboxGroup;
