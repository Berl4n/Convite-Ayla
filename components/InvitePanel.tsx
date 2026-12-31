import { event, mapaUrl, whatsappUrl } from './event';

export default function InvitePanel() {
  return (
    <section className="panel">
      <div className="eyebrow">Uma aventura no fundo do mar</div>
      <h1>{event.nome}</h1>
      <h2>{event.idade}</h2>
      <p className="intro">
        Prepare-se para mergulhar em um mar de alegria!<br />
        Você é nosso convidado especial para celebrar esse dia mágico.
      </p>
      <div className="details">
        <div className="detail"><strong>{event.data}</strong>Data da comemoração</div>
        <div className="detail"><strong>{event.horario}</strong>Esperamos você!</div>
      </div>
      <div className="location">
        <strong>🐚 {event.local}</strong>
        {event.endereco}.<br />
        <a className="map" href={mapaUrl} target="_blank" rel="noopener noreferrer">Ver localização no mapa</a>
      </div>
      <a className="btn primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">💗 CONFIRMAR PRESENÇA</a>
      <div className="small">Por favor, confirme até {event.prazo}.</div>
    </section>
  );
}
