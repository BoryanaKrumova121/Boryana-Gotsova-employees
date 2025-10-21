import { useState, useEffect } from "react";
import "./CSVFileUploader.scss";
import { calculateLongestPairs } from "../../utils/calculationUtils";
import DragAndDropWrapper from "../DragAndDropWrapper/DragAndDropWrapper";
import EmployeesList from "../EmployeesList/EmployeesList";

function CSVFileUploader() {
  const [longestPairs, setLongestPairs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (longestPairs.length > 0) {
      setLoading(false);
    }
  }, [longestPairs]);

  const handleStart = () => {
    setLoading(true);
  };

  const handleParsed = (parsedData) => {
    calculateLongestPairs(parsedData, setLongestPairs);
  };

  return (
    <div className="csv-uploader-container">
      <DragAndDropWrapper onParsed={handleParsed} onStart={handleStart} />
      {loading && (
        <div className="csv-loader" role="status" aria-live="polite">
          <span className="spinner" aria-hidden="true" />
          <span className="loader-text">Processing file…</span>
        </div>
      )}
      {!loading && <EmployeesList rows={longestPairs} />}
    </div>
  );
}

export default CSVFileUploader;
