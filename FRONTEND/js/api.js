async function apiGET(url) {
    const res = await fetch("http://localhost:3000" + url);
    return res.json();
}

async function apiPOST(url, data) {
    const res = await fetch("http://localhost:3000" + url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return res.json();
}

async function apiPUT(url, data) {
    const res = await fetch("http://localhost:3000" + url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return res.json();
}

async function apiDELETE(url) {
    const res = await fetch("http://localhost:3000" + url, {
        method: "DELETE"
    });
    return res.json();
}
