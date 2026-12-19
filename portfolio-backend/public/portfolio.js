document.querySelector('#add').addEventListener('submit', async e => {
    e.preventDefault();
    const r = await fetch('/portfolio/add', {
        method: 'POST',
        headers: {
            Authorization: 'Bearer ' + document.querySelector('#token').value
        },
        body: new FormData(e.target)
    });
    if (r.ok) location.reload();
    else document.querySelector('#result').textContent = await r.text();
});