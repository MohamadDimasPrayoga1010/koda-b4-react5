/**
 * Custom hook untuk mengelola data survey menggunakan localStorage.
 *
 * @hook
 * @returns {Object} Objek berisi state dan fungsi-fungsi untuk mengelola survey
 * @property {Array<Object>} surveyData - Data hasil survey yang tersimpan
 * @property {boolean} isLoading - Status loading saat inisialisasi data
 * @property {Function} addData - Menambahkan data survey baru ke localStorage
 * @property {Function} clearData - Menghapus semua data survey dari localStorage
 * @property {Function} deleteData - Menghapus satu data survey berdasarkan index
 */

import { useState, useEffect } from "react";
import {
  getSurveyData,
  addSurveyData,
  clearSurveyData,
  saveSurveyData,
} from "../utils/localStorage";

const UseSurveyData = () => {
  const [surveyData, setSurveyData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const data = getSurveyData();
    setSurveyData(data);
    setIsLoading(false);
  }, []);

  const addData = (newData) => {
    const updatedData = addSurveyData(newData);
    setSurveyData(updatedData);
  };

  const clearData = () => {
    clearSurveyData();
    setSurveyData([]);
  };

  const deleteData = (index) => {
    const newData = surveyData.filter((_, i) => i !== index);
    setSurveyData(newData);
    saveSurveyData(newData);
  };

  return {
    surveyData,
    isLoading,
    addData,
    clearData,
    deleteData,
  };
};

export default UseSurveyData;
