export const processFile = (file, onComplete, onStart) => {
  if (!file) return;

  if (typeof onStart === "function") onStart();

  const reader = new FileReader();
  reader.onload = (event) => {
    const text = event.target.result;
    try {
      const normalized = String(text).replace(/\r\n?/g, "\n");
      const rows = normalized
        .split("\n")
        .filter((line) => line.trim() !== "");
      const headers = rows[0].split(",");

      const parsedData = rows.slice(1).map((row) =>
        Object.fromEntries(headers.map((h, i) => [h, row.split(",")[i]]))
      );

      onComplete(parsedData);
    } catch (err) {
      onComplete([]);
    }
  };
  reader.readAsText(file);
};