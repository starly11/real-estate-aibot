import { useEffect, useState } from 'react';

export function usePageFadeIn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return visible;
}

export default usePageFadeIn;
