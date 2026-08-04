import { CATEGORIAS, type GlossaryEntry } from '../data/glossary';
import { CodeBlock } from './CodeBlock';

export function Card({ item }: { item: GlossaryEntry }) {
  const cat = CATEGORIAS.find((c) => c.id === item.categoria);
  return (
    <div className="card" id={item.id} style={{ '--cat-color': cat?.color } as React.CSSProperties}>
      <div className="card-head">
        <span className={'dot ' + item.categoria}></span>
        <span className="card-term">{item.termino}</span>
        <span className="card-translation">"{item.traduccion}"</span>
        <span className="badge">{cat?.label}</span>
      </div>
      <div className="card-resumen">{item.resumen}</div>
      <div className="card-explicacion">{item.explicacion}</div>
      <CodeBlock code={item.ejemplo} />
    </div>
  );
}
