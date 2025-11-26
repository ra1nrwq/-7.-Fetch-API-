export async function getData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Ошибка загрузки данных: " + response.status);
    }
    return await response.json();
}
