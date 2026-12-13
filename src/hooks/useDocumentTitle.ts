import { useEffect } from 'react';

const DEFAULT_TITLE = 'Bilingual Toddler Series — Korean–English books for toddlers';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
