export function LayerDiagram() {
  return (
    <div className="layer-diagram">
      <div className="layer-row">
        <div className="layer-box presentation">
          <strong>Presentación</strong>
          <span>Controladores, rutas, middlewares (Express)</span>
        </div>
      </div>
      <div className="layer-arrow">depende de ↓</div>
      <div className="layer-row">
        <div className="layer-box application">
          <strong>Aplicación</strong>
          <span>Casos de uso, DTOs, contratos de servicios</span>
        </div>
      </div>
      <div className="layer-arrow">depende de ↓</div>
      <div className="layer-row">
        <div className="layer-box domain">
          <strong>Dominio</strong>
          <span>Entidades, contratos de repositorio — el núcleo, sin dependencias externas</span>
        </div>
      </div>
      <div className="layer-arrow">↑ implementa los contratos del dominio</div>
      <div className="layer-row">
        <div className="layer-box infrastructure">
          <strong>Infraestructura</strong>
          <span>Repositorios concretos, bcrypt, JWT — detalles técnicos reemplazables</span>
        </div>
      </div>
    </div>
  );
}
