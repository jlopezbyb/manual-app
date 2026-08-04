import type { ReactNode, RefObject } from 'react';
import { NavLink } from 'react-router-dom';
import { IconClose, IconMenu, IconMoon, IconSearch, IconSun } from './icons';
import type { Tema } from '../hooks/useTheme';

interface SearchConfig {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  inputRef?: RefObject<HTMLInputElement>;
}

interface HeaderProps {
  tema: Tema;
  onToggleTema: () => void;
  search?: SearchConfig;
  onOpenMenu?: () => void;
  filters?: ReactNode;
}

export function Header({ tema, onToggleTema, search, onOpenMenu, filters }: HeaderProps) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        {onOpenMenu && (
          <button className="icon-btn menu-toggle" aria-label="Abrir menú de navegación" onClick={onOpenMenu}>
            <IconMenu />
          </button>
        )}

        <div className="brand">
          <span className="brand-mark">{'</>'}</span>
          <div className="brand-text">
            <strong>Manual de Sintaxis</strong>
            <small>TypeScript · Node.js · Express</small>
          </div>
        </div>

        <nav className="section-nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Diccionario
          </NavLink>
          <NavLink to="/clean-architecture" className={({ isActive }) => (isActive ? 'active' : '')}>
            Guía: Clean Architecture
          </NavLink>
        </nav>

        {search && (
          <div className="topbar-search">
            <div className="search-box">
              <IconSearch />
              <input
                ref={search.inputRef}
                type="text"
                placeholder={search.placeholder}
                value={search.value}
                onChange={(e) => search.onChange(e.target.value)}
              />
              {search.value ? (
                <button className="clear-btn" aria-label="Limpiar búsqueda" onClick={() => search.onChange('')}>
                  <IconClose style={{ width: 14, height: 14 }} />
                </button>
              ) : (
                <span className="kbd">/</span>
              )}
            </div>
          </div>
        )}

        <div className="topbar-actions">
          <button
            className="icon-btn"
            aria-label={tema === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            onClick={onToggleTema}
          >
            {tema === 'dark' ? <IconSun /> : <IconMoon />}
          </button>
        </div>
      </div>

      {filters && (
        <div className="topbar-filters">
          <div className="filters-inner">{filters}</div>
        </div>
      )}
    </header>
  );
}
