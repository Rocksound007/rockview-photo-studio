import React from "react";

interface Props {
  onUpload: (file: File) => void;
}

export default function UploadBox({ onUpload }: Props) {

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    onUpload(e.target.files[0]);
  };

  return (
    <div style={{marginBottom:20}}>
      <input
        type="file"
        accept="image/*"
        onChange={handleFile}
      />
    </div>
  );
}
