import { event } from './event';

export default function GiftsPanel({ onBack }: { onBack: () => void }) {
  return (
    <section className="panel">
      <div className="eyebrow">Com carinho</div>
      <div className="gift-title">Sugestões de presente</div>
      <p className="gift-copy">Sua presença é o nosso maior presente! Mas, se desejar mimar a {event.nome}, aqui vão algumas dicas:</p>
      <div className="gift-card"><strong>👗 Roupinhas</strong>Tamanho: {event.roupas}</div>
      <div className="gift-card"><strong>🧸 Brinquedos</strong>Idade: {event.brinquedos}</div>
      <div className="gift-card"><strong>👟 Calçados</strong>Numeração: {event.calcados}</div>
      <p className="gift-copy">Agradecemos todo carinho e amor nesse dia tão especial! 💕</p>
      <button type="button" className="btn secondary" onClick={onBack}>← Voltar ao convite</button>
    </section>
  );
}
