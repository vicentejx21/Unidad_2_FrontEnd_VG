const usuariosBody = document.getElementById('usuarios-body');

function verificarAcceso() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    if (!token || (user && user.role !== 'admin')) {
        window.location.href = 'index.html';
    }
}

verificarAcceso();

async function cargarUsuarios() {
    const token = localStorage.getItem('token');

    if (!token) {
        window.location.href = 'index.html';
        return;
    }

    try {
        const response = await fetch(`${API_URL}/users`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        const result = await response.json();

        if (response.ok) {
            renderizarTabla(result.data); 
        } else {
            console.error("Error al obtener usuarios:", result.message);
        }
    } catch (error) {
        console.error("Error de conexión:", error);
    }
}

function renderizarTabla(usuarios) {
    usuariosBody.innerHTML = ''; 

    usuarios.forEach(user => {
        
        let badgeClass = '';
        if (user.role === 'admin') badgeClass = 'badge-red';
        else if (user.role === 'coach') badgeClass = 'badge-blue';
        else badgeClass = 'badge-green';

        usuariosBody.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.full_name}</td>
                <td>${user.email.toLowerCase()}</td>
                <td><span class="badge ${badgeClass}">${user.role}</span></td>
                <td>
                    <button class="btn-edit" onclick="editarUsuario(${user.id})">✏️ Editar</button>
                    <button class="btn-delete" onclick="eliminarUsuario(${user.id})">🗑️ Eliminar</button>
                </td>
            </tr>
        `;
    });
}

cargarUsuarios();


async function eliminarUsuario(id) {
    const confirmar = confirm(`¿Estás seguro de que deseas eliminar al usuario con ID: ${id}?`);
    
    if (!confirmar) return;

    const token = localStorage.getItem('token');

    try {
        const response = await fetch(`${API_URL}/users/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        const result = await response.json();

        if (response.ok) {
            alert("Usuario eliminado correctamente"); 
            cargarUsuarios(); 
        } else {
            console.error("Error al eliminar:", result.message);
            alert("No se pudo eliminar al usuario: " + result.message);
        }

    } catch (error) {
        console.error("Error de conexión:", error);
        alert("Hubo un error de conexión con el servidor");
    }
}

async function cargarUsuarios() {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/users`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const result = await response.json();

    if (response.ok) {
        const tbody = document.getElementById('usuarios-body');
        tbody.innerHTML = '';

        result.data.forEach(user => {
            const fechaRaw = new Date(user.createdAt);
            const fechaFormateada = fechaRaw.toLocaleDateString('es-ES', {
                day: '2-digit', month: '2-digit', year: 'numeric'
            });

            tbody.innerHTML += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.full_name}</td>
                    <td>${user.email.toLowerCase()}</td>
                    <td><span class="badge badge-${user.role}">${user.role}</span></td>
                    <td>${fechaFormateada}</td>
                    <td>
                        <button class="btn-edit" onclick="abrirEditar(${user.id})">✏️</button>
                        <button class="btn-delete" onclick="eliminarUsuario(${user.id})">🗑️</button>
                    </td>
                </tr>
            `;
        });
    }
}

function aplicarValidacion(idInput, mensaje) {
    const input = document.getElementById(idInput);
    const span = document.getElementById(`error-${idInput}`);

    if (mensaje) {
        input.classList.add('input-error');
        span.textContent = mensaje;
        span.style.display = 'block';
        return false;
    } else {
        input.classList.remove('input-error');
        span.style.display = 'none';
        return true;
    }
}

document.getElementById('form-usuario').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const pass = document.getElementById('pass_new').value;
    const confirm = document.getElementById('pass_confirm').value;
    const email = document.getElementById('email_new').value;

    let valido = true;

    if (!email) valido = aplicarValidacion('email_new', 'El email es obligatorio');
    else aplicarValidacion('email_new', null);

    if (pass.length < 8) valido = aplicarValidacion('pass_new', 'Contraseña mínima 8 caracteres');
    else aplicarValidacion('pass_new', null);

    if (pass !== confirm) valido = aplicarValidacion('pass_confirm', 'Las contraseñas no coinciden');
    else aplicarValidacion('pass_confirm', null);

    if (valido) {
        console.log("Datos listos para enviar");
    }
});


cargarUsuarios();