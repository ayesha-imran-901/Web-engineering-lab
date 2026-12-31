"use client";

import { useEffect, useRef } from "react";

export default function LivePreview() {
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (previewRef.current) {
      previewRef.current.textContent = "<strong>Live Preview</strong>";
    }
  }, []);

  return <div ref={previewRef}></div>;
}