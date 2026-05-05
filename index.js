// Dummy Data
const users = [
  { name: "Rahul", email: "rahul@gmail.com", status: "Active" },
  { name: "Amit", email: "amit@gmail.com", status: "Inactive" },
  { name: "Sita", email: "sita@gmail.com", status: "Active" }
];

// Update Cards
document.getElementById("users").innerText = users.length;

const activeUsers = users.filter(u => u.status === "Active").length;
document.getElementById("active").innerText = activeUsers;

document.getElementById("revenue").innerText = "₹25,000";

// Fill Table
function displayUsers() {
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  users.forEach((user, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td style="color:${user.status === "Active" ? "green" : "red"}">
          ${user.status}
        </td>
        <td>
          <button onclick="deleteUser(${index})">Delete</button>
        </td>
      </tr>
    `;
  });

  // Update cards
  document.getElementById("users").innerText = users.length;
  document.getElementById("active").innerText =
    users.filter(u => u.status === "Active").length;
}
// Add User
function addUser() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const status = document.getElementById("status").value;

  const newUser = { name, email, status };
  users.push(newUser);

  displayUsers();
}
// Delete User
function deleteUser(index) {
  users.splice(index, 1);
  displayUsers();
}
// Initial Display
displayUsers();
//storage
let user = JSON.parse(localStorage.getItem("users")) || [];
//display users
localStorage.setItem("users", JSON.stringify(users));
//function to search user
function searchUser() {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(search)
  );

  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  filtered.forEach(user => {
    tableBody.innerHTML += `
      <tr>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.status}</td>
      </tr>
    `;
  });
}

