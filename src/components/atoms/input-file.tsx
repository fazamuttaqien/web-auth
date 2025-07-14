'use client';

import React from 'react';
import { Upload } from 'lucide-react';
import { Button } from './button';

interface UploadFileButtonProps {
  onFileSelect: (file: File | null) => void;
  buttonText?: string;
  accept?: string;
}

export default function UploadFileButton({
  onFileSelect,
  buttonText = 'Upload File',
  accept = '*',
}: UploadFileButtonProps) {
  const handleButtonClick = () => {
    document.getElementById('file-upload')?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div>
      <label htmlFor="file-upload" className="cursor-pointer">
        <Button onClick={handleButtonClick} type="button" variant="outline-primary">
          <Upload />
          {buttonText}
        </Button>
      </label>
      <input
        id="file-upload"
        type="file"
        className="hidden"
        accept={accept}
        onChange={handleFileChange}
      />
    </div>
  );
}
