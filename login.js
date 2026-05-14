
const loginForm = document.querySelector('form');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault(); 

    const email = document.querySelector('input[type="email"]').value;
    const password = document.querySelector('input[type="password"]').value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (response.ok) {
            localStorage.setItem('token', result.data.token);
            
            const user = result.data.user;
            localStorage.setItem('user', JSON.stringify(user));


            if (user.role === 'admin') {
                window.location.href = 'admin.html';
            } else if (user.role === 'coach') {
                window.location.href = 'coach.html';
            } else {
                window.location.href = 'usuario.html';
            }

        } else {
            alert("Error: " + (result.message || "Credenciales incorrectas")); 
        }

    } catch (error) {
        console.error("Error de conexión:", error);
    }
});