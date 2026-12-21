// Dados de contato usados em todas as páginas. Troque aqui e vale para o site inteiro.
window.HH = {
  marca: "H&H Services",
  whatsapp: "5511989971834",        // DDI + DDD + número, só dígitos
  whatsappTexto: "(11) 98997-1834"  // como aparece escrito
};
window.HH.link = function (texto) {
  return "https://wa.me/" + window.HH.whatsapp + "?text=" + encodeURIComponent(texto);
};
