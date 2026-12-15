// Las Tres Eras: el plato que gira, la cabecera que sigue la luz, el horario de hoy y el menú del móvil.
(() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Para probar otra fecha: ?fecha=2026-12-24T15:30
  const prueba = new URLSearchParams(location.search).get('fecha');
  const ahora = prueba ? new Date(prueba) : new Date();

  // --- El horario ---------------------------------------------------------
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

  function tramos(d) {
    const md = (d.getMonth() + 1) * 100 + d.getDate();
    if (md === 1225 || md === 101) return [];
    if (md === 1224 || md === 1231) return [[420, 840]];
    if (md === 106) return [[480, 840]];
    if (d.getDay() === 0) return [[480, 840]];
    return [[420, 840], [1020, 1230]];
  }

  function estado(d) {
    const min = d.getHours() * 60 + d.getMinutes();
    const hoy = tramos(d);
    const abierto = hoy.find(([a, c]) => min >= a && min < c);
    if (abierto) return { abierto: true, texto: `Abierto ahora. Cerramos a las ${hm(abierto[1])}.` };
    const luego = hoy.find(([a]) => a > min);
    if (luego) return { abierto: false, texto: `Ahora está cerrado. Abrimos hoy a las ${hm(luego[0])}.` };
    for (let i = 1; i <= 7; i++) {
      const otro = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      const t = tramos(otro);
      if (t.length) {
        const cuando = i === 1 ? 'mañana' : `el ${DIAS[otro.getDay()]}`;
        return { abierto: false, texto: `Ahora está cerrado. Abrimos ${cuando} a las ${hm(t[0][0])}.` };
      }
    }
  }

  const caja = document.getElementById('estado');
  if (caja) {
    const e = estado(ahora);
    caja.textContent = e.texto;
    caja.classList.toggle('cerrado', !e.abierto);
  }

  const fila = document.querySelector(`.horario tr[data-dias="${ahora.getDay()}"]`);
  if (fila) fila.classList.add('hoy');

  // El horario de Navidad, hasta el 6 de enero; los talleres que ya pasaron, apagados
  const finNavidad = new Date(2027, 0, 7);
  if (ahora >= finNavidad) {
    document.getElementById('horario-navidad')?.remove();
    document.getElementById('aviso-roscon')?.remove();
  }
  const hoy0 = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
  document.querySelectorAll('.fechas [data-fecha]').forEach(li => {
    const [a, m, d] = li.dataset.fecha.split('-').map(Number);
    if (new Date(a, m - 1, d) < hoy0) li.classList.add('pasado');
  });
  const anio = document.getElementById('anio');
  if (anio) anio.textContent = Math.max(2026, ahora.getFullYear());

  // --- El menú del móvil ----------------------------------------------------
  const boton = document.querySelector('.abrir-menu');
  const menu = document.getElementById('menu');
  const cerrarMenu = () => { menu.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); boton.textContent = 'Menú'; };
  boton.addEventListener('click', () => {
    const abrir = !menu.classList.contains('abierto');
    menu.classList.toggle('abierto', abrir);
    boton.setAttribute('aria-expanded', String(abrir));
    boton.textContent = abrir ? 'Cerrar' : 'Menú';
  });
  menu.addEventListener('click', e => { if (e.target.closest('a')) cerrarMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { cerrarMenu(); boton.focus(); } });

  // --- La cabecera sigue la luz y el plato gira al bajar ----------------------
  const cabecera = document.getElementById('cabecera');
  const zonas = [...document.querySelectorAll('[data-tono]:not(.cabecera)')];
  const plato = document.getElementById('plato');
  const enlaces = [...menu.querySelectorAll('a[href^="#"]')];
  const destinos = enlaces.map(a => document.querySelector(a.getAttribute('href')));
  let pendiente = false;

  function pintar() {
    pendiente = false;
    const y = scrollY;
    const linea = cabecera.offsetHeight / 2;
    const zona = zonas.find(z => { const r = z.getBoundingClientRect(); return r.top <= linea && r.bottom > linea; });
    cabecera.dataset.tono = zona ? zona.dataset.tono : 'dia';
    cabecera.classList.toggle('con-fondo', y > 24);
    if (plato && !quieto && y < innerHeight * 1.6) plato.style.transform = `rotate(${(y * 0.045).toFixed(2)}deg)`;
    let actual = -1;
    destinos.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= innerHeight * 0.35) actual = i; });
    enlaces.forEach((a, i) => i === actual ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } }, { passive: true });
  addEventListener('resize', pintar);
  pintar();
})();
