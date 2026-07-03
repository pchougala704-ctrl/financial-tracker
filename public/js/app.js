const apiBase = '/api/transactions';

async function loadTransactions() {
  const res = await fetch(apiBase);
  const txs = await res.json();
  const tbody = document.querySelector('#tx-table tbody');
  tbody.innerHTML = '';
  txs.forEach(tx => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${tx.description || ''}</td>
      <td>${Number(tx.amount).toFixed(2)}</td>
      <td>${tx.date}</td>
      <td>${tx.category || ''}</td>
      <td>${tx.type}</td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="deleteTx(${tx.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

async function addTx(formData) {
  const res = await fetch(apiBase, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  if (!res.ok) alert('Failed to add transaction');
  await loadTransactions();
}

async function deleteTx(id) {
  if (!confirm('Delete this transaction?')) return;
  const res = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
  if (!res.ok) alert('Failed to delete');
  await loadTransactions();
}

document.getElementById('tx-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = {
    description: document.getElementById('description').value,
    amount: parseFloat(document.getElementById('amount').value),
    date: document.getElementById('date').value,
    category: document.getElementById('category').value,
    type: document.getElementById('type').value
  };
  await addTx(data);
  e.target.reset();
});

window.addEventListener('load', () => {
  loadTransactions();
});
