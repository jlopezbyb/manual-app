import { HashRouter, Route, Routes } from 'react-router-dom';
import { GlossaryPage } from './components/GlossaryPage';
import { GuidePage } from './components/GuidePage';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { tema, toggleTema } = useTheme();

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<GlossaryPage tema={tema} onToggleTema={toggleTema} />} />
        <Route path="/clean-architecture" element={<GuidePage tema={tema} onToggleTema={toggleTema} />} />
      </Routes>
    </HashRouter>
  );
}
