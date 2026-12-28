/* Zulagenrechner auf altersvorsorgedepot.html. Rechnet nur im Browser, überträgt nichts.
   Förderung ab 2027: Grundzulage 50 % bis 360 €, 25 % auf weitere Beiträge bis 1.800 €;
   Kinderzulage 1 € je Euro bis 300 € je Kind; Mindestbeitrag 120 € im Jahr. */
(() => {
  'use strict';

  const form = document.querySelector('[data-avd-calc]');
  if (!form) return;

  const beitrag = form.querySelector('#avd-beitrag');
  const kinder = form.querySelector('#avd-kinder');
  const jung = form.querySelector('#avd-jung');
  const bonus = form.querySelector('[data-avd-bonus]');
  const feld = (name) => form.querySelector(`[data-avd="${name}"]`);
  const euro = (n) => `${n.toLocaleString('de-DE', { maximumFractionDigits: 2 })} €`;

  const rechnen = () => {
    const monat = Number(beitrag.value);
    const eigen = monat * 12;
    const grund = Math.min(eigen, 360) * 0.5 + Math.max(Math.min(eigen, 1800) - 360, 0) * 0.25;
    const kind = Math.min(eigen, 300) * Number(kinder.value);
    const einmalig = jung.checked ? 200 : 0;

    feld('monat').textContent = euro(monat);
    beitrag.setAttribute('aria-valuetext', `${monat} Euro im Monat`);
    feld('eigen').textContent = euro(eigen);
    feld('grund').textContent = `+ ${euro(grund)}`;
    feld('kind').textContent = `+ ${euro(kind)}`;
    bonus.hidden = !einmalig;
    feld('summe').textContent = euro(eigen + grund + kind + einmalig);
    feld('hinweis').textContent = eigen < 1800
      ? 'Die volle Grundzulage gibt es ab 150 € im Monat.'
      : eigen === 1800
        ? 'Damit erhalten Sie die volle Grundzulage.'
        : 'Die Grundzulage ist ausgeschöpft. Beiträge über 150 € im Monat erhöhen sie nicht weiter.';
  };

  form.addEventListener('input', rechnen);
  form.addEventListener('submit', (e) => e.preventDefault());
  rechnen();
})();
