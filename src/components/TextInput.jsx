/**
 * Props untuk komponen TextInput
 * @typedef {Object} TextInputProps
 * @property {string} label - Label untuk input field
 * @property {string} id - ID unik untuk input
 * @property {string} [type='text'] - Tipe input (text, number, email, dll)
 * @property {Object} register - Object register dari react-hook-form
 * @property {string} [error] - Pesan error validasi
 * @property {string} [placeholder='Jawaban anda'] - Placeholder text
 */

const TextInput = ({
  label,
  id,
  type = "text",
  register,
  error,
  placeholder = "Jawaban anda",
}) => {
  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-5 my-4">
      <div className="mb-8">
        <label htmlFor={id} className="text-base font-light cursor-pointer">
          {label}
        </label>
      </div>
      <div>
        <input
          {...register}
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete="off"
          className="w-3/5 h-8 border-none border-b border-gray-300 outline-none cursor-pointer focus:border-blue-600 transition-colors"
        />
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default TextInput;
