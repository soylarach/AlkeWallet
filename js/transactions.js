// ── Datos de transacciones ───────────────────────────────────────────────────
const transactions = [
  { id: 1, name: 'Compra en línea',        amount: -50.00,    type: 'expense', icon: '🛒', date: '20 jun 2025' },
  { id: 2, name: 'Depósito',               amount: +100.00,   type: 'income',  icon: '💰', date: '19 jun 2025' },
  { id: 3, name: 'Transferencia recibida', amount: +75.00,    type: 'income',  icon: '📥', date: '18 jun 2025' },
  { id: 4, name: 'Compra en línea',        amount: -5550.00,  type: 'expense', icon: '🛒', date: '17 jun 2025' },
  { id: 5, name: 'Depósito misma cuenta',  amount: +10500.00, type: 'neutral', icon: '🔄', date: '15 jun 2025' },
  { id: 6, name: 'Transferencia recibida', amount: +7575.00,  type: 'income',  icon: '📥', date: '12 jun 2025' },
];

let activeFilter = 'all';

// ── Formatear monto ──────────────────────────────────────────────────────────
function formatAmount(amount) {
  return '$' + Math.abs(amount).toLocaleString('es-AR', { minimumFractionDigits: 2 });
}

// ── Calcular y mostrar balance total ─────────────────────────────────────────
function updateBalance() {
  const total = transactions.reduce((sum, tx) => sum + tx.amount, 0);
  const sign  = total >= 0 ? '+' : '-';
  $('#totalBalance').text(sign + formatAmount(total));
}

// ── Renderizar tabla de transacciones ────────────────────────────────────────
function renderTable(data) {
  const $tbody = $('#txList').empty();
  $('#emptyState').hide();
  $('#txTable').show();

  if (data.length === 0) {
    $('#txTable').hide();
    $('#emptyState').show();
    return;
  }

  $.each(data, function (index, tx) {
    const sign      = tx.amount >= 0 ? '+' : '-';
    const amountStr = sign + formatAmount(tx.amount);
    const typeLabel = { income: 'Ingreso', expense: 'Egreso', neutral: 'Transferencia' }[tx.type];

    // Color de la fila según tipo
    const rowClass  = { income: 'table-success', expense: 'table-danger', neutral: 'table-info' }[tx.type];

    // Color del monto
    const amountClass = { income: 'text-success', expense: 'text-danger', neutral: 'text-info' }[tx.type];

    const $row = $(`
      <tr class="${rowClass}">
        <td>${index + 1}</td>
        <td style="font-size:1.3rem; text-align:center;">${tx.icon}</td>
        <td>${tx.name}</td>
        <td><span class="badge badge-pill badge-${tx.type === 'income' ? 'success' : tx.type === 'expense' ? 'danger' : 'info'}">${typeLabel}</span></td>
        <td>${tx.date}</td>
        <td class="${amountClass} font-weight-bold">${amountStr}</td>
      </tr>
    `);

    $tbody.append($row);
  });
}

// ── Aplicar filtro activo + término de búsqueda ──────────────────────────────
function applyFilters() {
  const term     = $('#searchTx').val().trim().toLowerCase();
  const filtered = transactions.filter(function (tx) {
    const matchType   = activeFilter === 'all' || tx.type === activeFilter;
    const matchSearch = !term || tx.name.toLowerCase().includes(term);
    return matchType && matchSearch;
  });
  renderTable(filtered);
}

// ── Evento: botones de filtro (jQuery selector) ──────────────────────────────
$('.filter-btn').on('click', function () {
  $('.filter-btn').removeClass('active');
  $(this).addClass('active');
  activeFilter = $(this).data('filter');
  applyFilters();
});

// ── Evento: búsqueda en tiempo real (jQuery selector) ────────────────────────
$('#searchTx').on('input', function () {
  applyFilters();
});

// ── Inicialización ───────────────────────────────────────────────────────────
$(document).ready(function () {
  updateBalance();
  renderTable(transactions);
});