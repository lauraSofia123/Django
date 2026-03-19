const API = "/api/users/";

const usersState = document.getElementById("users-state");
const tableBody = document.getElementById("users-table-body");
const userDetail = document.getElementById("user-detail");
const createResult = document.getElementById("create-result");

function getCookie(name) {
    return document.cookie
        .split("; ")
        .find(row => row.startsWith(name + "="))
        ?.split("=")[1];
}

async function request(url, options = {}) {
    const res = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": getCookie("csrftoken"),
        },
        ...options
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) throw { status: res.status, data };

    return data;
}

function renderUsers(users) {
    tableBody.innerHTML = users.map(u => `
        <tr>
            <td>${u.id}</td>
            <td>${u.username}</td>
            <td>${u.email}</td>
            <td>${u.first_name} ${u.last_name}</td>
            <td>${u.is_active ? "Si" : "No"}</td>
            <td>${u.is_staff ? "Si" : "No"}</td>
        </tr>
    `).join("");
}

document.getElementById("load-users").onclick = async () => {
    usersState.textContent = "Cargando...";

    try {
        const users = await request(API);
        renderUsers(users);
        usersState.textContent = "OK";
    } catch {
        usersState.textContent = "Error";
    }
};

document.getElementById("search-form").onsubmit = async (e) => {
    e.preventDefault();
    const id = e.target["user-id"].value;

    try {
        const user = await request(API + id + "/");
        userDetail.textContent = JSON.stringify(user, null, 2);
    } catch {
        userDetail.textContent = "Error";
    }
};

document.getElementById("create-form").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target;

    const data = {
        username: f.username.value,
        email: f.email.value,
        first_name: f.first_name.value,
        last_name: f.last_name.value,
        password: f.password.value,
        is_staff: f.is_staff.checked,
        is_active: f.is_active.checked
    };

    try {
        const res = await request(API, {
            method: "POST",
            body: JSON.stringify(data)
        });

        createResult.textContent = JSON.stringify(res, null, 2);
        f.reset();
    } catch {
        createResult.textContent = "Error creando usuario";
    }
};