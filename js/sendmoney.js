let selectedContact = null;

// ── Helper: alerta Bootstrap ──────────────────────────────────────────────────
// type: 'success' | 'danger' | 'warning' | 'info'
function showAlert(type, message) {
  const html = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="close" data-dismiss="alert">
        <span>&times;</span>
      </button>
    </div>`;
  $('#alertContainer').html(html);

  // Auto-cerrar alertas de éxito después de 4 segundos
  if (type === 'success') {
    setTimeout(() => $('#alertContainer .alert').alert('close'), 4000);
  }
}

// ── Mostrar formulario de nuevo contacto ──────────────────────────────────────
$('#btnMostrarFormulario').on('click', function () {
  $('#newContactForm').slideDown(250);
  $(this).hide();
});

// ── Ocultar formulario al cancelar ───────────────────────────────────────────
$('#btnCancelar').on('click', function () {
  $('#newContactForm').slideUp(250);
  $('#btnMostrarFormulario').show();
  clearNewContactForm();
});

// ── Validar y guardar nuevo contacto ─────────────────────────────────────────
$('#btnGuardarContacto').on('click', function () {
  if (!validateNewContactForm()) return;

  const name  = $('#newName').val().trim();
  const cbu   = $('#newCBU').val().trim();
  const alias = $('#newAlias').val().trim();
  const banco = $('#newBanco').val().trim();

  // Agregar contacto a la lista
  const li = `
    <li class="list-group-item" data-name="${name}" data-alias="${alias}">
      <div class="contact-info">
        <strong class="contact-name">${name}</strong><br>
        <small class="contact-details text-muted">CBU: ${cbu} · Alias: ${alias} · Banco: ${banco}</small>
      </div>
    </li>`;
  $('#contactList').append(li);

  showAlert('success', `Contacto <strong>${name}</strong> agregado correctamente.`);
  $('#newContactForm').slideUp(250);
  $('#btnMostrarFormulario').show();
  clearNewContactForm();
});

// ── Validaciones del formulario ───────────────────────────────────────────────
function validateNewContactForm() {
  let valid = true;

  // Nombre obligatorio
  const name = $('#newName').val().trim();
  if (!name) {
    $('#newName').addClass('is-invalid');
    valid = false;
  } else {
    $('#newName').removeClass('is-invalid').addClass('is-valid');
  }

  // CBU: exactamente 22 dígitos numéricos
  const cbu = $('#newCBU').val().trim();
  if (!/^\d{22}$/.test(cbu)) {
    $('#newCBU').addClass('is-invalid');
    valid = false;
  } else {
    $('#newCBU').removeClass('is-invalid').addClass('is-valid');
  }

  // Alias obligatorio
  const alias = $('#newAlias').val().trim();
  if (!alias) {
    $('#newAlias').addClass('is-invalid');
    valid = false;
  } else {
    $('#newAlias').removeClass('is-invalid').addClass('is-valid');
  }

  // Banco obligatorio
  const banco = $('#newBanco').val().trim();
  if (!banco) {
    $('#newBanco').addClass('is-invalid');
    valid = false;
  } else {
    $('#newBanco').removeClass('is-invalid').addClass('is-valid');
  }

  return valid;
}

// ── Limpiar campos del formulario ─────────────────────────────────────────────
function clearNewContactForm() {
  $('#newName, #newCBU, #newAlias, #newBanco').val('').removeClass('is-invalid is-valid');
}

// ── Búsqueda en tiempo real por nombre o alias ────────────────────────────────
$('#searchContact').on('input', function () {
  const term = $(this).val().trim().toLowerCase();
  $('#contactList .list-group-item').each(function () {
    const name  = $(this).data('name').toLowerCase();
    const alias = $(this).data('alias').toLowerCase();
    const match = !term || name.includes(term) || alias.includes(term);
    $(this).toggle(match);
  });
});

// ── Seleccionar contacto → mostrar botón Enviar dinero ────────────────────────
$(document).on('click', '#contactList .list-group-item', function () {
  $('#contactList .list-group-item').removeClass('selected');
  $(this).addClass('selected');
  selectedContact = $(this).data('name');
  $('#btnEnviarDinero').fadeIn(200);
});

// ── Enviar dinero → mensaje de confirmación ───────────────────────────────────
$('#btnEnviarDinero').on('click', function () {
  if (!selectedContact) return;

  showAlert('success', `✅ Dinero enviado exitosamente a <strong>${selectedContact}</strong>.`);

  // Deseleccionar contacto y ocultar botón
  $('#contactList .list-group-item').removeClass('selected');
  $('#btnEnviarDinero').fadeOut(200);
  selectedContact = null;
});