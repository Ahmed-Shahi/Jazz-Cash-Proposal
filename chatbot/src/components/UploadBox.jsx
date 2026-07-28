import { useState, useRef } from "react";

const API_URL = "http://localhost:8000";

export default function UploadBox({ onUploaded }) {
  const [status, setStatus] = useState("idle"); // idle | uploading | done | error
  const [fileName, setFileName] = useState("");
  const inputRef = useRef(null);

  async function handleFile(file) {
    if (!file) return;
    setFileName(file.name);
    setStatus("uploading");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${API_URL}/upload`, { method: "POST", body: formData });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      setStatus("done");
      onUploaded(data);
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <div
      className="border border-dashed border-amber/40 rounded-lg p-4 text-center cursor-pointer hover:border-amber transition-colors"
      onClick={() => inputRef.current.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handleFile(e.dataTransfer.files[0]);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,.txt"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />
      <p className="text-sm text-gray-400 font-mono">
        {status === "idle" && "Drop a PDF / DOCX / TXT here, or click to browse"}
        {status === "uploading" && `Processing ${fileName}...`}
        {status === "done" && `✓ ${fileName} indexed`}
        {status === "error" && `✗ Failed to upload ${fileName}`}
      </p>
    </div>
  );
}
