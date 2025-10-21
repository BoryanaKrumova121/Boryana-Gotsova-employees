import React, { useMemo } from "react";
import { csvFileUploaderTexts } from "../CSVFileUploader/CSVFileUploader.properties";

export default function EmployeesList({ rows }) {
  const columns = useMemo(
    () => [
      { field: "projectId", label: csvFileUploaderTexts.projectIdHeader },
      { field: "employee1", label: csvFileUploaderTexts.employee1Header },
      { field: "employee2", label: csvFileUploaderTexts.employee2Header },
      { field: "duration", label: csvFileUploaderTexts.totalDaysHeader },
    ],
    []
  );

  const sortedRows = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      const { field, direction } = { field: "duration", direction: "desc" };
      const aValue = a[field];
      const bValue = b[field];
      if (aValue === bValue) return 0;
      const comparison = aValue > bValue ? 1 : -1;
      return direction === "asc" ? comparison : -1 * comparison;
    });
    return copy;
  }, [rows]);

  if (!rows || rows.length === 0) return null;
  
  return (
    <div className="employees-list">
      <h3>{csvFileUploaderTexts.analysisTitle}</h3>
      <div className="csv-uploader-grid">
        {columns.map((column) => (
          <button
            key={column.field}
            type="button"
            className="grid-cell grid-header"
          >
            {column.label}
          </button>
        ))}

        {sortedRows.map((row, idx) => (
          <React.Fragment key={idx}>
            {columns.map((column) => (
              <div key={column.field} className="grid-cell">{row[column.field]}</div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
