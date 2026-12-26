// Buton: tur boşsa birincil, "ikincil" ise çerçeveli
export const dugme = (yazi, adres, tur = '') => `<a class="dugme ${tur}" href="${adres}">${yazi}</a>`;
