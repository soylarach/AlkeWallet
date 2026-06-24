// ─── Helper: mostrar alerta Bootstrap ────────────────────────────────────────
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
}
$('#loginForm').submit(function (e) {
  e.preventDefault();
  const email    = $('#email').val().trim();
  const password = $('#password').val().trim();

  if (!email || !password) {
    showAlert('warning', 'Por favor completa todos los campos antes de continuar.');
    return;
  }

  if (email === 'usuario@alke.com' && password === '12345') {
    showAlert('success', '¡Inicio de sesión exitoso! Redirigiendo…');

    setTimeout(function () {
      window.location.href = 'menu.html';
    }, 1500);

  } else {
    showAlert('danger', 'Correo o contraseña incorrectos. USUARIO: usuario@alke.com | CONTRASEÑA: 12345');
  }
});