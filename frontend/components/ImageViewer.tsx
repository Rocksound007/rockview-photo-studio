import React from "react";

interface Props {
  image: string | null;
}

export default function ImageViewer({ image }: Props) {

  if (!image) return null;

  return (
    <div style={{marginTop:20}}>
      <img
        src={image}
        style={{
          maxWidth: "500px",
          borderRadius: 10,
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)"
        }}
      />
    </div>
  );
}
