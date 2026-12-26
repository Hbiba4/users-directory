let usersContainer = document.getElementById("usersContainer");
let searchInput = document.getElementById("search");
let reloadBtn = document.getElementById("reloadBtn");
let total = document.getElementById("total");
let message = document.getElementById("message");

let users = [];

function displayUsers(list) {
    usersContainer.innerHTML = "";
    total.textContent = "Total users: " + list.length;

    list.forEach(function(user) {
        usersContainer.innerHTML += `
            <div class="card">
                <span class="tab">${user.name.charAt(0)}</span>
                <h2>${user.name}</h2>
                <p>Email: ${user.email}</p>
                <p>Username: ${user.username}</p>
                <p>Phone: ${user.phone}</p>
                <p>City: ${user.address.city}</p>
            </div>
        `;
    });
}

function searchUsers() {
    let text = searchInput.value.toLowerCase();

    let result = users.filter(function(user) {
        return user.name.toLowerCase().includes(text);
    });

    displayUsers(result);

    if (result.length === 0) {
        message.textContent = "No users found";
    } else {
        message.textContent = "";
    }
}

async function getUsers() {
    message.textContent = "Loading...";
    message.className = "";
    usersContainer.innerHTML = "";
    total.textContent = "";
    users = [];
    reloadBtn.disabled = true;
    searchInput.disabled = true;

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        users = await response.json();
        searchInput.disabled = false;
        searchUsers();
    } catch (error) {
        console.log("Error: ", error.message);
        message.textContent = "Something went wrong. Check your internet and press Reload.";
        message.className = "error";
    }

    reloadBtn.disabled = false;
}

searchInput.addEventListener("input", searchUsers);
reloadBtn.addEventListener("click", getUsers);

getUsers();
