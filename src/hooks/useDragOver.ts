import React, { useState } from "react";

export function useDragOver(
  onDragOver: (e: React.DragEvent) => void,
  onDrop: (e: React.DragEvent) => void,
) {
  const [isDragOver, setIsDragOver] = useState(false);

  function handleDragOver(e: React.DragEvent) {
    onDragOver(e);
    setIsDragOver(true);
  }

  function handleDragLeave(e: React.DragEvent) {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    onDrop(e);
    setIsDragOver(false);
  }

  return { isDragOver, handleDragOver, handleDragLeave, handleDrop };
}
