import { useCallback, useEffect, useState } from 'react';

export type Tema = 'dark' | 'light';

export function useTheme() {
  const [tema, setTema] = useState<Tema>(() => {
    const attr = document.documentElement.getAttribute('data-theme') as Tema | null;
    return attr === 'light' || attr === 'dark' ? attr : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tema);
    try {
      localStorage.setItem('manual-theme', tema);
    } catch {
      // localStorage no disponible: se ignora, el tema seguira funcionando en memoria
    }
  }, [tema]);

  const toggleTema = useCallback(() => {
    setTema((actual) => (actual === 'dark' ? 'light' : 'dark'));
  }, []);

  return { tema, toggleTema };
}
