
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatAr } from '../utils/money.js';
import { groupByCategory, totalTodo } from '../utils/totals.js';

export function buildPdf(domain, categories, expenses, date = new Date()) {
  const todo = expenses.filter((e) => e.status === 'todo');
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text(domain.name, 14, 20);
  doc.setFontSize(10);
  doc.text(`Ilaikoo - ${date.toLocaleDateString('fr-FR')}`, 14, 27);

  const body = groupByCategory(todo, categories).flatMap((group) => [
    [
      { content: group.name, styles: { fontStyle: 'bold', fillColor: [240, 232, 214] } },
      { content: formatAr(group.total), styles: { fontStyle: 'bold', halign: 'right', fillColor: [240, 232, 214] } },
    ],
    ...group.items.map((e) => [
      e.description ? `${e.name}\n${e.description}` : e.name,
      formatAr(e.price),
    ]),
  ]);

  autoTable(doc, {
    startY: 34,
    head: [['Produit', 'Prix estimé']],
    body,
    foot: [['Total', formatAr(totalTodo(todo))]],
    showFoot: 'lastPage',
    headStyles: { fillColor: [23, 27, 34] },
    footStyles: { fillColor: [217, 179, 108], textColor: [20, 17, 10] },
    columnStyles: { 1: { halign: 'right', cellWidth: 45 } },
  });

  return doc;
}

export function downloadPdf(domain, categories, expenses) {
  const fileName = domain.name.replace(/[\\/:*?"<>|]/g, '-');
  buildPdf(domain, categories, expenses).save(`${fileName}.pdf`);
}
