

/**
 * Props untuk komponen RadioGroup
 * @typedef {Object} RadioGroupProps
 * @property {string} label - Label untuk radio group
 * @property {string} name - Nama field untuk form
 * @property {Array<{value: string, label: string}>} options - Array opsi radio button
 * @property {Function} register - Function register dari react-hook-form
 * @property {string} [error] - Pesan error validasi
 */

const RadioGroup = ({ label, name, options, register, error }) => {
  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-5 my-4">
      <div className="mb-8">
        <label className="text-base font-light cursor-pointer">{label}</label>
      </div>
      <div className="flex flex-col gap-3">
        {options.map((option) => (
          <div key={option.value} className="flex items-center gap-3">
            <input
              type="radio"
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
      {error && (
        <p className="text-red-500 text-sm mt-2" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default RadioGroup;
