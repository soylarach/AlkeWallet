// ── Estado del balance ────────────────────────────────────────────────────────
let balance = 0;

// ── Helper: formatear monto en pesos argentinos ───────────────────────────────
function formatBalance(amount) {
    return '$ ' + amount.toLocaleString('es-AR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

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

    // Auto-cerrar alertas de éxito y danger después de 4 segundos
    if (type === 'success' || type === 'danger') {
        setTimeout(() => $('#alertContainer .alert').alert('close'), 4000);
    }
}

// ── Helper: mostrar alerta de redirección y redirigir ────────────────────────
function showRedirectAlert(screenName, url) {
    showAlert('info', `<strong>Redirigiendo a ${screenName}…</strong>`);
    setTimeout(function () {
        window.location.href = url;
    }, 1500);
}

// ── Helper: actualizar balance en pantalla ────────────────────────────────────
function updateBalance() {
    $('#balance').text(formatBalance(balance));
}

// ── Helper: validar monto ingresado ──────────────────────────────────────────
function getValidAmount() {
    const amount = parseFloat($('#amount').val());
    if (!amount || amount <= 0) {
        showAlert('warning', 'Por favor ingresa un monto válido mayor a <strong>$ 0</strong>.');
        $('#amount').addClass('is-invalid');
        return null;
    }
    $('#amount').removeClass('is-invalid').addClass('is-valid');
    return amount;
}

// ── Botón: Depositar (operación) ──────────────────────────────────────────────
$('#depositBtn').on('click', function () {
    const amount = getValidAmount();
    if (!amount) return;

    balance += amount;
    updateBalance();
    showAlert('success', `✅ Depósito de <strong>${formatBalance(amount)}</strong> realizado con éxito.`);
    $('#amount').val('').removeClass('is-valid');
});

// ── Botón: Retirar ────────────────────────────────────────────────────────────
$('#withdrawBtn').on('click', function () {
    const amount = getValidAmount();
    if (!amount) return;

    if (amount > balance) {
        showAlert('danger', `❌ Saldo insuficiente. Tu balance actual es <strong>${formatBalance(balance)}</strong>.`);
        $('#amount').addClass('is-invalid');
        return;
    }

    balance -= amount;
    updateBalance();
    showAlert('success', `✅ Retiro de <strong>${formatBalance(amount)}</strong> realizado con éxito.`);
    $('#amount').val('').removeClass('is-valid');
});

// ── Limpiar validación al escribir ───────────────────────────────────────────
$('#amount').on('input', function () {
    $(this).removeClass('is-invalid is-valid');
});

// ── Botones de navegación ─────────────────────────────────────────────────────
$('#btnDepositar').on('click', function () {
    showRedirectAlert('Depositar', '/Users/soylarach/Desktop/BOOTCAMP FRONT END/proyecto2/deposit.html');
});

$('#btnEnviar').on('click', function () {
    showRedirectAlert('Enviar Dinero', '/Users/soylarach/Desktop/BOOTCAMP FRONT END/proyecto2/sendmoney.html');
});

$('#btnMovimientos').on('click', function () {
    showRedirectAlert('Últimos Movimientos', '/Users/soylarach/Desktop/BOOTCAMP FRONT END/proyecto2/transactions.html');
});

// ── Inicialización ────────────────────────────────────────────────────────────
$(document).ready(function () {
    updateBalance();
});