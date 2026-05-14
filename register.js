function validarCampo(idInput, mensajeError) {
    const input = document.getElementById(idInput);
    const span = document.getElementById(`error-${idInput}`);

    if (mensajeError) {
        input.classList.add('input-error');
        span.textContent = mensajeError;
        span.style.display = 'block';
        return false;
    } else {
        input.classList.remove('input-error');
        span.textContent = '';
        span.style.display = 'none';
        return true;
    }
}