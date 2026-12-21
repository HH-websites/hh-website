// Dados de contato usados em todas as páginas. Troque aqui e vale para o site inteiro.
window.HH = {
  marca: "H&H Services",
  whatsapp: "5511900000000",        // DDI + DDD + número, só dígitos (provisório)
  whatsappTexto: "(11) 90000-0000"  // como aparece escrito (provisório)
};
window.HH.link = function (texto) {
  return "https://wa.me/" + window.HH.whatsapp + "?text=" + encodeURIComponent(texto);
};
