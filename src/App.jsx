import React, { useState, useEffect } from "react";
import SurveyForm from "./pages/SurveyForm";
import DataTable from "./pages/DataTable";
import { getSurveyData } from "./utils/localStorange";

const App = () => {
  const [surveyData, setSurveyData] = useState([]);
  const [showTable, setShowTable] = useState(false);

  useEffect(() => {
    setSurveyData(getSurveyData());
  }, []);

  const handleSubmitSurvey = (data) => {
    setSurveyData(data); 
    setShowTable(true);
  };

  const handleBackToForm = () => {
    setShowTable(false);
  };

  return (
    <>
      {showTable ? (
        <DataTable data={surveyData} onBackToForm={handleBackToForm} />
      ) : (
        <SurveyForm onSubmit={handleSubmitSurvey} />
      )}
    </>
  );
};

export default App;
