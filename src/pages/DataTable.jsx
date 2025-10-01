import React, { useState } from "react";
import { clearSurveyData } from "../utils/localStorange";

/**
 * @component
 * @param {Object} props
 * @param {Array<Object>} props.data - Array berisi daftar hasil survey.
 * @param {Function} props.onBackToForm - Callback untuk kembali ke form input survey. 
 */

const DataTable = ({ data, onBackToForm }) => {
  const [message, setMessage] = useState(""); 

  const handleClearAll = () => {
    clearSurveyData();
    setMessage("Semua data survey berhasil dihapus!");
    setTimeout(() => {
      setMessage("");
      onBackToForm(); 
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-300">
      <div className="w-full flex flex-col items-center py-10 px-5">
        <div className="w-3/5 bg-white mb-8 rounded-lg shadow-lg p-6 border-t-8 border-blue-500">
          <h1 className="text-2xl font-semibold">Tabel Hasil Survey</h1>
        </div>

        {message && (
          <div className="w-3/5 mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-center font-semibold">
            {message}
          </div>
        )}

        {data.length === 0 ? (
          <div className="w-3/5 bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-500">Belum ada data survey</p>
          </div>
        ) : (
          <div className="w-3/5 overflow-x-auto">
            <table className="w-full bg-white rounded-lg overflow-hidden shadow-lg">
              <thead className="bg-blue-500 text-white uppercase tracking-wide">
                <tr>
                  <th className="py-3 px-5 text-center border-b border-gray-300 font-bold">
                    Nama
                  </th>
                  <th className="py-3 px-5 text-center border-b border-gray-300">
                    Umur
                  </th>
                  <th className="py-3 px-5 text-center border-b border-gray-300">
                    Jenis Kelamin
                  </th>
                  <th className="py-3 px-5 text-center border-b border-gray-300">
                    Perokok
                  </th>
                  <th className="py-3 px-5 text-center border-b border-gray-300">
                    Rokok yang pernah dicoba
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-5 text-center border-b border-gray-200 font-bold text-gray-700">
                      {item.nama}
                    </td>
                    <td className="py-3 px-5 text-center border-b border-gray-200">
                      {item.umur}
                    </td>
                    <td className="py-3 px-5 text-center border-b border-gray-200">
                      {item.jeniskelamin}
                    </td>
                    <td className="py-3 px-5 text-center border-b border-gray-200">
                      {item.perokok}
                    </td>
                    <td className="py-3 px-5 text-center border-b border-gray-200">
                      {item.rokokApa.length > 0
                        ? item.rokokApa.join(", ")
                        : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={onBackToForm}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
          >
            Kembali ke Form
          </button>
          {data.length > 0 && (
            <button
              onClick={handleClearAll}
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-all shadow-md hover:shadow-lg"
            >
              Hapus Semua Data
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataTable;
