import { useCallback } from 'react';

export const useFileAction = (normalizeLink: (url: string) => string) => {
  const handleDownload = useCallback(
    (link: string | Blob, filename = 'file') => {
      if (!link) return;

      let downloadLink: string;
      if (typeof link === 'string') {
        downloadLink = normalizeLink(link);
      } else {
        downloadLink = URL.createObjectURL(link);
      }

      const a = document.createElement('a');
      a.href = downloadLink;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      if (typeof link !== 'string') {
        setTimeout(() => URL.revokeObjectURL(downloadLink), 10000);
      }
    },
    [normalizeLink],
  );

  return { handleDownload };
};
