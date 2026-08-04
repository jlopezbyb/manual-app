import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIAS, GLOSSARY, type Categoria } from '../data/glossary';
import { Header } from './Header';
import { Card } from './Card';
import { IconEmpty } from './icons';
import type { Tema } from '../hooks/useTheme';

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

function coincide(item: (typeof GLOSSARY)[number], consulta: string): boolean {
  if (!consulta) return true;
  const q = normalizar(consulta);
  const campos = [item.termino, item.traduccion, item.resumen, item.explicacion, item.tags.join(' ')];
  return campos.some((campo) => normalizar(campo).includes(q));
}

interface GlossaryPageProps {
  tema: Tema;
  onToggleTema: () => void;
}

export function GlossaryPage({ tema, onToggleTema }: GlossaryPageProps) {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [categoriaActiva, setCategoriaActiva] = useState<Categoria | 'todos'>('todos');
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

  const filtrados = useMemo(() => {
    return GLOSSARY.filter((item) => {
      const pasaCategoria = categoriaActiva === 'todos' || item.categoria === categoriaActiva;
      return pasaCategoria && coincide(item, query);
    });
  }, [query, categoriaActiva]);

  const agrupados = useMemo(() => {
    const grupos: Record<string, typeof GLOSSARY> = {};
    for (const cat of CATEGORIAS) grupos[cat.id] = [];
    for (const item of filtrados) grupos[item.categoria].push(item);
    for (const key of Object.keys(grupos)) {
      grupos[key].sort((a, b) => a.termino.localeCompare(b.termino));
    }
    return grupos;
  }, [filtrados]);

  function irA(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuAbierto(false);
  }

  const filtersNode = (
    <>
      <div className="filters">
        <button
          className={'filter-btn' + (categoriaActiva === 'todos' ? ' active' : '')}
          onClick={() => setCategoriaActiva('todos')}
        >
          Todos
        </button>
        {CATEGORIAS.map((cat) => (
          <button
            key={cat.id}
            className={'filter-btn' + (categoriaActiva === cat.id ? ' active' : '')}
            onClick={() => setCategoriaActiva(cat.id)}
          >
            <span className={'dot ' + cat.id}></span>
            {cat.label}
          </button>
        ))}
      </div>
      <div className="results-count">
        {filtrados.length} resultado{filtrados.length !== 1 ? 's' : ''}
      </div>
    </>
  );

  return (
    <div className="app">
      <Header
        tema={tema}
        onToggleTema={onToggleTema}
        onOpenMenu={() => setMenuAbierto(true)}
        search={{
          value: query,
          onChange: setQuery,
          placeholder: 'Busca un término, ej: "interface", "middleware", "caso de uso"...',
          inputRef,
        }}
        filters={filtersNode}
      />

      <div className="layout">
        <aside className={'sidebar' + (menuAbierto ? ' open' : '')}>
          {CATEGORIAS.map((cat) => {
            const items = GLOSSARY.filter((i) => i.categoria === cat.id && coincide(i, query)).sort((a, b) =>
              a.termino.localeCompare(b.termino),
            );
            if (items.length === 0) return null;
            return (
              <div className="sidebar-section" key={cat.id}>
                <h4>
                  {cat.label} ({items.length})
                </h4>
                {items.map((item) => (
                  <div className="sidebar-link" key={item.id} onClick={() => irA(item.id)}>
                    <span className="term-row">
                      <span className={'dot ' + item.categoria}></span>
                      <span className="tname">{item.termino}</span>
                    </span>
                  </div>
                ))}
              </div>
            );
          })}
        </aside>

        <div className={'backdrop' + (menuAbierto ? ' open' : '')} onClick={() => setMenuAbierto(false)}></div>

        <main className="main">
          <div className="content">
            <div className="hero">
              <h1>Referencia de sintaxis en español</h1>
              <p>
                Consulta rápida de palabras reservadas, funciones y conceptos de TypeScript, Node.js, Express y
                Clean Architecture, con traducción, explicación y ejemplo de código.
              </p>
              <div className="hero-stats">
                {CATEGORIAS.map((cat) => (
                  <span className="stat-chip" key={cat.id}>
                    <span className={'dot ' + cat.id}></span> {cat.label} ·{' '}
                    <strong>{GLOSSARY.filter((d) => d.categoria === cat.id).length}</strong>
                  </span>
                ))}
              </div>
            </div>

            {filtrados.length === 0 && (
              <div className="empty">
                <IconEmpty />
                <h3>Sin resultados</h3>
                <p>Prueba con otra palabra o revisa la ortografía.</p>
              </div>
            )}

            {CATEGORIAS.map((cat) => {
              const items = agrupados[cat.id];
              if (!items || items.length === 0) return null;
              return (
                <div key={cat.id}>
                  <div className="category-heading">
                    <span className={'dot ' + cat.id}></span>
                    {cat.label}
                    <span className="category-count">({items.length})</span>
                  </div>
                  {items.map((item) => (
                    <Card key={item.id} item={item} />
                  ))}
                </div>
              );
            })}

            <div className="footer">
              <span>Manual de Sintaxis · TypeScript, Node.js, Express y Clean Architecture</span>
              <span>{GLOSSARY.length} términos documentados</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
