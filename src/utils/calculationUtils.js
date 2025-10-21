import { parseExcelDate } from './dateUtils';

export const calculateLongestPairs = (csvData, setLongestPairs) => {
  if (!csvData.length) return;

  const employeeData = csvData.map((row) => ({
    EmpID: row.EmpID,
    ProjectID: row.ProjectID,
    DateFrom: parseExcelDate(row.DateFrom),
    DateTo: parseExcelDate(row.DateTo),
  }));

  const projects = {};
  employeeData.forEach((entry) => {
    if (entry.ProjectID && !projects[entry.ProjectID]) projects[entry.ProjectID] = [];
    if (entry.ProjectID) projects[entry.ProjectID].push(entry);
  });

  const projectResults = [];

  Object.entries(projects).forEach(([projectId, employees]) => {
    const pairDurations = {};

    for (let i = 0; i < employees.length; i++) {
      for (let j = i + 1; j < employees.length; j++) {
        const e1 = employees[i];
        const e2 = employees[j];

        const start = e1.DateFrom > e2.DateFrom ? e1.DateFrom : e2.DateFrom;

        const e1HasEndDate = e1.DateTo;
        const e2HasEndDate = e2.DateTo;

        const end = e1HasEndDate && e2HasEndDate
          ? (e1HasEndDate < e2HasEndDate ? e1HasEndDate : e2HasEndDate)
          : e1HasEndDate || e2HasEndDate || new Date();

        const msPerDay = 1000 * 60 * 60 * 24;
        const startDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        const endDay = new Date(end.getFullYear(), end.getMonth(), end.getDate());
        if (endDay >= startDay) {
          const overlapDays = Math.floor((endDay - startDay) / msPerDay) + 1;
          if (overlapDays > 0) {
            const key = [e1.EmpID, e2.EmpID].sort().join("-");
            pairDurations[key] = (pairDurations[key] || 0) + overlapDays;
          }
        }
      }
    }

    if (Object.keys(pairDurations).length > 0) {
      const maxDuration = Math.max(...Object.values(pairDurations));
      const longestPairsInProject = Object.entries(pairDurations)
        .filter(([_, duration]) => duration === maxDuration)
        .map(([pair, duration]) => {
          const [emp1, emp2] = pair.split("-");
          return {
            employee1: emp1,
            employee2: emp2,
            duration: Math.round(duration),
          };
        });

      longestPairsInProject.forEach((pair) => {
        projectResults.push({
          employee1: pair.employee1,
          employee2: pair.employee2,
          projectId: projectId,
          duration: pair.duration,
        });
      });
    }
  });

  setLongestPairs(projectResults);
};