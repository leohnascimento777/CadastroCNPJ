export default function SociosList({ socios }) {
  if (!socios || socios.length === 0) return null;

  return (
    <div className="socios-list">
      {socios.map((socio, i) => (
        <div key={i} className="socio-item">
          <div className="socio-avatar">
            {socio.nome.charAt(0).toUpperCase()}
          </div>
          <div className="socio-info">
            <span className="socio-nome">{socio.nome}</span>
            {socio.qualificacao && (
              <span className="socio-qualificacao">{socio.qualificacao}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
