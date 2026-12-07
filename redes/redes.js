(function () {
  var S = window.SM, h = '';
  h += '<section id="redes" class="sm v1"><div class="sm-wrap">';
  h += '<div class="sm-cabeza"><div><span class="sm-ceja">Nuevo · Redes sociales</span>' +
       '<h2 style-x>Tus redes, al día.<br><span class="sm-resalte">Sin que lo pienses.</span></h2>' +
       '<p class="sm-sub">Diseñamos, publicamos y respondemos en Instagram, Facebook, TikTok y las que uses. Vos aprobás el calendario y listo.</p></div>' +
       S.equipo(true) + '</div>';
  h += '<div class="sm-paquetes">';
  S.paquetes.forEach(function (p) {
    h += '<article class="sm-paq' + (p.top ? ' sm-paq--top' : '') + '">' + (p.top ? '<span class="sm-paq-etq">El más elegido</span>' : '') +
      '<h3>' + p.nombre + '</h3><p class="sm-paq-para">' + p.para + '</p>' +
      '<p class="sm-num">' + p.precio + ' <small>/mes</small></p><p class="sm-paq-redes">' + p.redes + '</p>' +
      '<ul class="sm-ok">' + p.items.map(function (i) { return '<li>' + S.check + i + '</li>'; }).join('') + '</ul>' +
      '<a class="sm-btn ' + (p.top ? 'sm-btn--naranja' : 'sm-btn--tinta') + '" href="' + S.wa('Hola, me interesa el plan ' + p.nombre + ' de redes') + '">Quiero este</a></article>';
  });
  h += '</div>';
  h += '<div class="sm-mail"><div><h3>Mailing que sale solo</h3><p>Un bot manda los mails por vos y nuestro CM lo maneja. <b>Desde ' + S.mailing.precio.replace('desde ', '') + '.</b></p></div>' +
       '<div class="sm-flujo">' + S.mailing.pasos.map(function (p) { return '<span>' + p + '</span>'; }).join('<em>→</em>') + '</div>' +
       '<a class="sm-btn sm-btn--tinta" href="' + S.wa('Hola, me interesa el mailing automático') + '">Sumarlo</a></div>';
  h += '<div class="sm-port"><div class="sm-port-txt"><span class="sm-ceja">Portfolios</span>' +
       '<h2>Tu trabajo,<br>mostrado <span class="sm-resalte">como merece.</span></h2>' +
       '<p class="sm-sub">Páginas de presentación estilo Behance para quien vive de su imagen: modelos, estudios de tatuaje, actores, fotógrafos.</p>' +
       '<p class="sm-precio">Pago único ' + S.portfolios.precio + '</p>' +
       '<a class="sm-btn sm-btn--tinta" href="' + S.wa('Hola, quiero un portfolio') + '">Quiero mi portfolio</a></div><div class="sm-rubros">';
  S.portfolios.rubros.forEach(function (r) {
    h += '<article class="sm-rubro">' + S.galeria(r.tono, r.id === 'actores') + '<div class="sm-rubro-pie"><h3>' + r.nombre + '</h3><p>' + r.bajada + '</p></div></article>';
  });
  h += '<div class="sm-ya"><img src="img/trabajo-sg.jpg" alt="Web de SG Representaciones"><p><b>Ya hicimos uno:</b> SG Representaciones muestra a sus artistas con fotos y videos.</p>' +
       '<a class="sm-btn sm-btn--blanco" href="https://sgrepresentaciones.com" target="_blank" rel="noopener">Verlo →</a></div>';
  h += '</div></div></div></section>';
  S.montar(h.replace(' style-x', ''), S.pintar);
})();
