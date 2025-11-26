import { getData } from "./api.js";
import { renderUsers } from "./renderer.js";

document.getElementById("load").addEventListener("click", async () => {
    try {
        const users = await getData("https://jsonplaceholder.typicode.com/users");
        renderUsers(users);

    } catch (error) {
        alert("Ошибка: " + error.message);
    }
});