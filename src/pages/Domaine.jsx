
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import Confirm from '../components/Confirm.jsx';
import ExpenseForm from '../components/ExpenseForm.jsx';
import ExpenseGrid from '../components/ExpenseGrid.jsx';
import { db } from '../db/db.js';
import { deleteExpense, markDone } from '../db/expenses.js';
import { downloadPdf } from '../services/pdf.js';
import { formatAr } from '../utils/money.js';
import { sortExpenses } from '../utils/sort.js';
import { totalTodo } from '../utils/totals.js';

export default function Domaine({ domains, expenses }) {
  const id = Number(useParams().id);
  const domain = domains.find((d) => d.id === id);
  const categories = useLiveQuery(() => db.categories.where('domainId').equals(id).toArray(), [id]) ?? [];
  const [filter, setFilter] = useState(null);
  const [mode, setMode] = useState('desc');
  const [adding, setAdding] = useState(false);
  const [confirm, setConfirm] = useState(null); // { type, expense }

  if (!domain) return <Navigate to="/" replace />;

  const todo = expenses.filter((e) => e.domainId === id && e.status === 'todo');
  const shown = sortExpenses(todo.filter((e) => !filter || e.categoryId === filter), mode, categories);

  return (
    <>
      <Link to="/" className="back-link">← Mes projets</Link>
      <div className="row between">
        <div className="project-title">
          <h1 className="page-title">{domain.name}</h1>
          <div className="project-summary">{todo.length} produit(s) · Total : <strong>{formatAr(totalTodo(todo))}</strong></div>
        </div>
        <div className="row project-buttons">
          <button type="button" disabled={!todo.length} onClick={() => downloadPdf(domain, categories, todo)}>↓ Télécharger en PDF</button>
          <button type="button" className="gold" onClick={() => setAdding(true)}>+ Ajouter un produit</button>
        </div>
      </div>
      <div className="toolbar">
        <div className="row filters" role="group" aria-label="Filtrer par catégorie">
          <button type="button" className={!filter ? 'gold' : ''} aria-pressed={!filter} onClick={() => setFilter(null)}>Toutes</button>
          {categories.map((c) => (
            <button type="button" key={c.id} className={filter === c.id ? 'gold' : ''} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>{c.name}</button>
          ))}
        </div>
        <select className="sort" aria-label="Trier par" value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="desc">Prix décroissant</option>
          <option value="asc">Prix croissant</option>
          <option value="category">Catégorie</option>
        </select>
      </div>

      
      <ExpenseGrid expenses={shown} categories={categories}
        onDone={(expense) => setConfirm({ type: 'done', expense })}
        onDelete={(expense) => setConfirm({ type: 'delete', expense })} />


      {adding && <ExpenseForm domain={domain} categories={categories} onClose={() => setAdding(false)} />}
      {confirm?.type === 'done' && (
        <Confirm title="Dépense effectuée ?" action="✓ Oui, effectuée" tone="green"
          text={`« ${confirm.expense.name} » ira dans l’historique. Le total du projet passera à ${formatAr(totalTodo(todo) - confirm.expense.price)}.`}
          onConfirm={() => markDone(confirm.expense.id)} onClose={() => setConfirm(null)} />
      )}
      {confirm?.type === 'delete' && (
        <Confirm title={`Supprimer « ${confirm.expense.name} » ?`} action="Supprimer" tone="red"
          text="Pour une saisie erronée ou un achat abandonné. Le produit n’ira pas dans l’historique."
          onConfirm={() => deleteExpense(confirm.expense.id)} onClose={() => setConfirm(null)} />
      )}
    </>
  );
}
