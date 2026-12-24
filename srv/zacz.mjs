// „Co chcesz mu przekazać?” (apka: app/zacz.js). Po swojej lekcji kumpel ze wspólnej passy zostawia najwyżej 5 słów osobie, która dziś lekcji jeszcze nie ma.
// Leży w jego zapisie pary: ws[ja] = [s, d, o, f, z, 'tekst', dzień, wyciszenie]. Moje ws[on][7] = 1 znaczy, że go wyciszyłem.
// Od jednej osoby raz dziennie. To słowa człowieka, więc idą też między 22 a północą, kiedy zwykłe przypomnienia już milczą.
// Do wysyłki (srv/send.mjs) dokłada to dolacz_zacz.mjs, w obu wersjach tak samo: tej ze strony i tej z gałęzi `powiadomienia`.
const arr = x => Array.isArray(x) ? x : [];
const dni = n => n === 1 ? '1 dzień' : `${n} dni`;
// wspólna passa na dany dzień (jak w apce): zamrożenia łatają opuszczone dni; null = zgasła, wygasła albo nie ma zapisu
const passa = (r, day) => {
  if (!Array.isArray(r)) return null; let s = Math.max(0, +r[0] || 0), d = +r[1]; const o = +r[2] || 0, f = Math.max(0, Math.min(2, +r[3] || 0));
  if (!(d >= -1)) d = -1;
  if (s > 0 && d < day - 1) { if (day - 1 - d > f) return null; d = day - 1; }
  if (s === 0 && day - o > 7) return null;
  return [s, d];
};
const zyje = r => r && r[0] > 0 && r[1] >= 0;
export const tekst = t => String(t || '').replace(/[<>\u0000-\u001f\u007f]/g, ' ').replace(/(https?:|www\.)\S*/gi, ' ').replace(/\s+/g, ' ').trim().split(' ').slice(0, 5).join(' ').slice(0, 40).trim();
const znacz = (o, k, day) => { const n = {}; for (const i in (o || {})) if (+o[i] >= day - 1) n[i] = +o[i]; n[k] = day; return n; };
// zrobione = adresat ma już dzisiejszą lekcję (wtedy nic nie idzie). Zwraca jedno powiadomienie albo null
export function wiad(p, soc, st, zrobione, day) {
  const me = soc[p]; if (!me || !me.ws || zrobione) return null;
  let top = null;
  for (const k in me.ws) {
    const x = soc[k], m = me.ws[k], r = x && x.ws && x.ws[p];
    if (!Array.isArray(m) || !Array.isArray(r) || +r[6] !== day || +m[7] || !arr(me.fr).includes(k) || (st.wsm || {})[k] === day) continue;
    const t = tekst(r[5]), a = passa(m, day), b = passa(r, day); if (!t || !a && !b) continue;
    const v = Math.max(zyje(a) ? a[0] : 0, zyje(b) ? b[0] : 0);
    if (!top || v > top.v) top = { k, v, h: x.h, t };
  }
  if (!top) return null;
  return { t: `@${top.h}: „${top.t}”`, b: top.v ? `${dni(top.v)} razem, brakuje twojej lekcji.` : 'Jedna lekcja i wasz wspólny ogień się zapali.', u: '#start', g: 'wiad', i: 'dwa_ognie',
    // wsa: „teraz ty” od tej samej osoby już dziś nie idzie, bo jej słowa mówią to samo
    set: { wsm: znacz(st.wsm, top.k, day), wsa: znacz(st.wsa, top.k, day) } };
}
