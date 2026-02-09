let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let user = {
        name: document.getElementById("name").value,
        email: document.getElementById("Email").value,
        password: document.getElementById("password").value
    };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    displayTable();
    this.reset();
});

function displayTable() {
    let existingTable = document.getElementById("userTable");
    if (existingTable) {
        existingTable.remove();
    }

    let table = document.createElement("table");
    table.id = "userTable";

    let header = table.insertRow();
    header.innerHTML = `
        <th>Name</th>
        <th>Email</th>
        <th>Password</th>
    `;

    users.forEach(user => {
        let row = table.insertRow();
        row.insertCell(0).innerText = user.name;
        row.insertCell(1).innerText = user.email;
        row.insertCell(2).innerText = user.password;
    });

    document.body.appendChild(table);
}

// Load table on page refresh
displayTable();
