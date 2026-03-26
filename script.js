function addPlayer(){
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const position = document.getElementById("position").value;

    fetch('/add-player', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({name, age, position})
    })
    .then(res => res.json())
    .then(data => {
        loadPlayers();
    });
}

function loadPlayers(){
    fetch('/players')
    .then(res => res.json())
    .then(data => {
        const table = document.getElementById("playerTable");
        table.innerHTML = `
            <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Position</th>
            </tr>
        `;

        data.forEach(p => {
            const row = table.insertRow();
            row.insertCell(0).innerText = p.name;
            row.insertCell(1).innerText = p.age;
            row.insertCell(2).innerText = p.position;
        });
    });
}

window.onload = loadPlayers;