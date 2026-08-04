import { useEffect, useRef, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import { IconCheck, IconCopy } from './icons';

interface CodeBlockProps {
  code: string;
  lang?: string;
}

export function CodeBlock({ code, lang = 'typescript' }: CodeBlockProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (ref.current) {
      Prism.highlightElement(ref.current);
    }
  }, [code, lang]);

  function copiar() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        setCopiado(true);
        setTimeout(() => setCopiado(false), 1600);
      });
    }
  }

  return (
    <div className="code-wrap">
      <button className={'copy-btn' + (copiado ? ' copied' : '')} onClick={copiar} aria-label="Copiar código">
        {copiado ? <IconCheck /> : <IconCopy />}
        {copiado ? 'Copiado' : 'Copiar'}
      </button>
      <pre>
        <code ref={ref} className={`language-${lang}`}>
          {code}
        </code>
      </pre>
    </div>
  );
}
