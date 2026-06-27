const API_URL = 'http://localhost:8080/api/users';
const userModal = new bootstrap.Modal(document.getElementById('userModal'));

document.addEventListener('DOMContentLoaded', loadUsers);
document.getElementById('userForm').addEventListener('submit', saveUser);

// READ - Obtener todos los usuarios de la API
async function loadUsers() {
    try {
        const response = await fetch(API_URL);
        const users = await response.json();
        const tbody = document.getElementById('userTableBody');
        tbody.innerHTML = '';

        users.forEach(user => {
            tbody.innerHTML += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.profile ? user.profile.phoneNumber : 'N/A'}</td>
                    <td>${user.profile ? user.profile.address : 'N/A'}</td>
                    <td>
                        <button class="btn btn-warning btn-sm me-2" onclick="editUser(${user.id})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="deleteUser(${user.id})">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error('Error cargando usuarios:', error);
    }
}

// CREATE / UPDATE - Enviar datos al Servidor
async function saveUser(e) {
    e.preventDefault();
    
    const id = document.getElementById('userId').value;
    const userData = {
        name: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        profile: {
            id: document.getElementById('profileId').value || null,
            phoneNumber: document.getElementById('userPhone').value,
            address: document.getElementById('userAddress').value
        }
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    try {
        await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        userModal.hide();
        loadUsers();
    } catch (error) {
        console.error('Error al guardar:', error);
    }
}

// Cargar datos en el formulario para Editar
async function editUser(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const user = await response.json();

        document.getElementById('userId').value = user.id;
        document.getElementById('userName').value = user.name;
        document.getElementById('userEmail').value = user.email;
        document.getElementById('profileId').value = user.profile ? user.profile.id : '';
        document.getElementById('userPhone').value = user.profile ? user.profile.phoneNumber : '';
        document.getElementById('userAddress').value = user.profile ? user.profile.address : '';

        document.getElementById('modalTitle').innerText = 'Editar Usuario';
        userModal.show();
    } catch (error) {
        console.error('Error al obtener usuario:', error);
    }
}

// DELETE - Eliminar registro
async function deleteUser(id) {
    if (confirm('¿Está seguro de eliminar este registro?')) {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            loadUsers();
        } catch (error) {
            console.error('Error al eliminar:', error);
        }
    }
}

function clearForm() {
    document.getElementById('userForm').reset();
    document.getElementById('userId').value = '';
    document.getElementById('profileId').value = '';
    document.getElementById('modalTitle').innerText = 'Registrar Usuario';
}