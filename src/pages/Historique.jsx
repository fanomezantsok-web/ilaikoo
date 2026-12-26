import { restoreExpense } from '../db/expenses.js';
import { formatAr } from '../utils/money.js';
import { totalDone } from '../utils/totals.js';

const month = (iso) => new Date(iso).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
const day = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

export default function Historique({ domains, expenses }) {
  const done = expenses.filter((e) => e.status === 'done').sort((a, b) => b.doneAt.localeCompare(a.doneAt));
  const months = [...new Set(done.map((e) => month(e.doneAt)))];

  return (
    <>
      <h1 className="page-title">Historique</h1>
      <section className="hero">
        <div className="hero-label">Déjà dépensé</div>
        <div className="amount spent">{formatAr(totalDone(done))}</div>
        <div>{done.length} achat(s) effectué(s)</div>
      </section>
      {!done.length && (
        <p className="card empty">Aucun achat effectué pour l’instant. Un produit marqué « Effectuée » apparaîtra ici.</p>
      )}
      {months.map((m) => (
        <section key={m}>
          <h2 className="month">{m}</h2>
          <ul className="history">
            {done.filter((e) => month(e.doneAt) === m).map((e) => (
              <li key={e.id}>
                <span className="history-date">{day(e.doneAt)}</span>
                <div className="history-name">
                  <strong>{e.name}</strong>
                  <span className="muted">{domains.find((d) => d.id === e.domainId)?.name ?? `${e.domainName} (supprimé)`}</span>
                </div>
                <strong className="history-price">{formatAr(e.price)}</strong>
                {e.domainId && <button type="button" onClick={() => restoreExpense(e.id)}>↺ Remettre</button>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
