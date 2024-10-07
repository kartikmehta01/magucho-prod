import { useEffect, useState } from 'react';

export const mediumScreenSize = 768;

export default function useWindowWidth() {
  const [width, setWindowWidth] = useState<number>(980);

  useEffect(() => {
    if (window) {
      setWindowWidth(window.innerWidth);
    }
    const onResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, []);
  return width;
}
