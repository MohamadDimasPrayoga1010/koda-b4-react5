const SURVEY_DATA_KEY = "surveyData";

export const getSurveyData = () => {
  try {
    const data = localStorage.getItem(SURVEY_DATA_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading localStorage:", error);
    return [];
  }
};

export const addSurveyData = (newData) => {
  const existingData = getSurveyData();
  const updatedData = [...existingData, newData];
  localStorage.setItem(SURVEY_DATA_KEY, JSON.stringify(updatedData));
  return updatedData;
};

export const clearSurveyData = () => {
  try {
    localStorage.removeItem(SURVEY_DATA_KEY);
    return true;
  } catch (error) {
    console.error("Error clearing localStorage:", error);
    return false;
  }
};
