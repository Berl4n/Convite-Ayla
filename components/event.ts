// Edite aqui os dados da festa
export const event = {
  nome: 'Ayla',
  idade: '1 aninho',
  data: '31 de janeiro',
  horario: 'Às 17 horas',
  local: 'Espaço Unedunetê Kids',
  endereco: 'Av. Doutor José Rufino, 1012 – Areias, Recife',
  whatsapp: '5581998565834',
  mensagem: 'Olá! Confirmo minha presença no aniversário de 1 aninho da Ayla. 💜',
  prazo: '21 de janeiro (10 dias antes da festa)',
  roupas: '1 a 2 anos',
  brinquedos: '1 a 2 anos',
  calcados: '23 a 26',
};

export const mapaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.local}, ${event.endereco.replace(' – ', ', ')}`)}`;
export const whatsappUrl = `https://wa.me/${event.whatsapp}?text=${encodeURIComponent(event.mensagem)}`;
