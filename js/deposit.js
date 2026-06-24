// ── Estado de la cuenta ───────────────────────────────────────────────────────
let currentBalance = 0;

// ── Helper: mostrar alerta Bootstrap ─────────────────────────────────────────
// type: 'success' | 'danger' | 'warning' | 'info'
function showAlert(type, message) {
  const alertHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="close" data-dismiss="alert" aria-label="Cerrar">
        <span aria-hidden="true">&times;</span>
      </button>
    </div>`;
  $('#alertContainer').html(alertHTML);

  // Auto-cerrar alertas de éxito después de 4 segundos
  if (type === 'success') {
    setTimeout(() => $('#alertContainer .alert').alert('close'), 4000);
  }
}

// ── Actualizar balance visible en pantalla ────────────────────────────────────
function updateBalance() {
  const formatted = currentBalance.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  $('#currentBalance').text('$ ' + formatted);
}

// ── Validar monto ingresado ───────────────────────────────────────────────────
function validateAmount(amount) {
  if (!amount && amount !== 0) {
    showAlert('warning', 'Por favor ingresa un monto antes de continuar.');
    $('#depositAmount').addClass('is-invalid').removeClass('is-valid');
    return false;
  }
  if (amount <= 0) {
    showAlert('danger', 'El monto debe ser mayor a <strong>$ 0</strong>.');
    $('#depositAmount').addClass('is-invalid').removeClass('is-valid');
    return false;
  }
  if (amount > 1000000) {
    showAlert('danger', 'El monto máximo por depósito es <strong>$ 1.000.000</strong>.');
    $('#depositAmount').addClass('is-invalid').removeClass('is-valid');
    return false;
  }
  $('#depositAmount').removeClass('is-invalid').addClass('is-valid');
  return true;
}

// ── Manejo del formulario con jQuery ─────────────────────────────────────────
$('#depositForm').submit(function (e) {
  e.preventDefault();

  // Selector jQuery para obtener el monto
  const amount = parseFloat($('#depositAmount').val());

  // Validar antes de procesar
  if (!validateAmount(amount)) return;

  // Procesar depósito
  currentBalance += amount;
  updateBalance();

  // Formatear monto para el mensaje
  const formatted = amount.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  showAlert('success', `
    ✅ Depósito de <strong>$ ${formatted}</strong> realizado con éxito.<br>
    <small>Nuevo balance: <strong>$ ${currentBalance.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</strong></small>
  `);

  // Limpiar el formulario después del depósito
  $('#depositAmount').val('').removeClass('is-valid');
});

// ── Limpiar validación al escribir ───────────────────────────────────────────
$('#depositAmount').on('input', function () {
  $(this).removeClass('is-invalid is-valid');
  $('#alertContainer').empty();
});

// ── Inicialización ────────────────────────────────────────────────────────────
$(document).ready(function () {
  updateBalance();
});