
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
      <h1>Historique</h1>
      <section className="card">
        <div className="muted">Déjà dépensé</div>
        <div className="amount" style={{ color: 'var(--green)' }}>{formatAr(totalDone(done))}</div>
        <div className="muted">{done.length} achat(s) effectué(s)</div>
      </section>
      {months.map((m) => (
        <section key={m}>
          <h2>{m}</h2>
          <div className="table-box">
            <table>
              <tbody>
                {done.filter((e) => month(e.doneAt) === m).map((e) => (
                  <tr key={e.id}>
                    <td>{day(e.doneAt)}</td>
                    <td><strong>{e.name}</strong></td>
                    <td>{domains.find((d) => d.id === e.domainId)?.name ?? `${e.domainName} (supprimé)`}</td>
                    <td className="right"><strong>{formatAr(e.price)}</strong></td>
                    <td className="right">
                      {e.domainId && <button type="button" onClick={() => restoreExpense(e.id)}>↺ Remettre</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </>
  );
}
