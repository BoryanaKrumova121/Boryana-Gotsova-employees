import { processFile } from "../../utils/fileUtils";
import { csvFileUploaderTexts } from "../CSVFileUploader/CSVFileUploader.properties";

export default function DragAndDropWrapper({ onParsed, onStart }) {
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e?.dataTransfer?.files?.[0];
    if (file) {
      processFile(file, onParsed, onStart);
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  return (
    <div onDrop={handleDrop} onDragOver={handleDragOver}>
      <h2>{csvFileUploaderTexts.title}</h2>
      <p>{csvFileUploaderTexts.subtitle}</p>
      <input
        type="file"
        accept=".csv"
        onChange={(e) => {
          const file = e?.target?.files?.[0];
          if (file) {
            processFile(file, onParsed, onStart);
          }
        }}
      />
    </div>
  );
}
