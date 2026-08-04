import { Link } from 'react-router-dom';
import type { GuideStep } from '../data/guide';
import { CAPAS_LABEL } from '../data/guide';
import { CodeBlock } from './CodeBlock';

export function StepCard({ step }: { step: GuideStep }) {
  return (
    <div className="step" id={step.id}>
      <div className="step-num">{step.numero}</div>
      <div className="step-head">
        <span className="step-title">{step.titulo}</span>
        <span className={'layer-badge ' + step.capa}>{CAPAS_LABEL[step.capa]}</span>
      </div>
      {step.archivo && <div className="step-file">{step.archivo}</div>}
      <div className="step-desc">{step.descripcion}</div>
      <CodeBlock code={step.codigo} />
      {step.conceptos.length > 0 && (
        <div className="step-concepts">
          {step.conceptos.map((concepto) => (
            <Link key={concepto} className="concept-tag" to={`/?q=${encodeURIComponent(concepto)}`}>
              {concepto}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
