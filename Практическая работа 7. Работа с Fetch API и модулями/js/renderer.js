export function renderUsers(users) {
    const list = document.getElementById("result");
    list.innerHTML = ""; 

    users.forEach(user => {
        const item = document.createElement("li");
        item.textContent = `${user.name} — ${user.email}`;
        list.appendChild(item);
    });
}