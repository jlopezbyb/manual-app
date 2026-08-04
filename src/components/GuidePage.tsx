import { useEffect, useMemo, useRef, useState } from 'react';
import { GUIDE_STEPS } from '../data/guide';
import { Header } from './Header';
import { LayerDiagram } from './LayerDiagram';
import { StepCard } from './StepCard';
import { IconEmpty } from './icons';
import type { Tema } from '../hooks/useTheme';

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

function coincide(step: (typeof GUIDE_STEPS)[number], consulta: string): boolean {
  if (!consulta) return true;
  const q = normalizar(consulta);
  const campos = [step.titulo, step.descripcion, step.conceptos.join(' ')];
  return campos.some((campo) => normalizar(campo).includes(q));
}

interface GuidePageProps {
  tema: Tema;
  onToggleTema: () => void;
}

export function GuidePage({ tema, onToggleTema }: GuidePageProps) {
  const [query, setQuery] = useState('');
  const [menuAbierto, setMenuAbierto] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') setMenuAbierto(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuAbierto ? 'hidden' : '';
  }, [menuAbierto]);

  const filtrados = useMemo(() => GUIDE_STEPS.filter((s) => coincide(s, query)), [query]);

  function irA(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuAbierto(false);
  }

  return (
    <div className="app">
      <Header
        tema={tema}
        onToggleTema={onToggleTema}
        onOpenMenu={() => setMenuAbierto(true)}
        search={{
          value: query,
          onChange: setQuery,
          placeholder: 'Busca un paso, ej: "controlador", "repositorio", "JWT"...',
          inputRef,
        }}
      />

      <div className="layout">
        <aside className={'sidebar' + (menuAbierto ? ' open' : '')}>
          <div className="sidebar-section">
            <h4>Pasos de la guía ({filtrados.length})</h4>
            {filtrados.map((step) => (
              <div className="sidebar-link" key={step.id} onClick={() => irA(step.id)}>
                <span className="term-row">
                  <span className="dot clean-architecture"></span>
                  <span className="tname">
                    {step.numero}. {step.titulo}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </aside>

        <div className={'backdrop' + (menuAbierto ? ' open' : '')} onClick={() => setMenuAbierto(false)}></div>

        <main className="main">
          <div className="content content-wide">
            <div className="hero">
              <h1>Construí una API REST con Clean Architecture</h1>
              <p>
                Guía paso a paso para construir, desde cero, una API de tareas con registro e inicio de sesión (JWT)
                y un CRUD sencillo, organizada en capas: dominio, aplicación, infraestructura y presentación.
              </p>
              <div className="hero-stats">
                <span className="stat-chip">
                  <strong>{GUIDE_STEPS.length}</strong> pasos
                </span>
                <span className="stat-chip">Node.js + Express + TypeScript</span>
                <span className="stat-chip">Login con JWT</span>
                <span className="stat-chip">CRUD de tareas</span>
              </div>
            </div>

            {query === '' && (
              <div className="guide-intro">
                <LayerDiagram />
              </div>
            )}

            {filtrados.length === 0 && (
              <div className="empty">
                <IconEmpty />
                <h3>Sin resultados</h3>
                <p>Prueba con otra palabra o revisa la ortografía.</p>
              </div>
            )}

            {filtrados.map((step) => (
              <StepCard key={step.id} step={step} />
            ))}

            <div className="footer">
              <span>Guía: API REST con Clean Architecture</span>
              <span>{GUIDE_STEPS.length} pasos documentados</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
