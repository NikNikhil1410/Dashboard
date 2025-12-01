// ------------------ DUMMY DATA ------------------
const users = [
    { id: 1, name: "John Doe", email: "john@mail.com", country: "USA", revenue: 120, rating: 4, status: "Active" },
    { id: 2, name: "Sara Smith", email: "sara@mail.com", country: "UK", revenue: 90, rating: 5, status: "Active" },
    { id: 3, name: "Aman Singh", email: "aman@mail.com", country: "India", revenue: 70, rating: 3, status: "Inactive" },
    { id: 4, name: "Meera Kumar", email: "meera@mail.com", country: "India", revenue: 200, rating: 4, status: "Active" },
    { id: 5, name: "Jake Brown", email: "jake@mail.com", country: "Canada", revenue: 150, rating: 4, status: "Active" },
    { id: 6, name: "Linda White", email: "linda@mail.com", country: "USA", revenue: 110, rating: 5, status: "Inactive" },
    { id: 7, name: "Tom Green", email: "tom@mail.com", country: "UK", revenue: 130, rating: 3, status: "Active" },
    { id: 8, name: "Emma Wilson", email: "emma@mail.com", country: "Canada", revenue: 95, rating: 4, status: "Active" }

    
];
for (let i = 11; i <= 1500; i++) {
  users.push({
    id: i,
    name: `User ${i}`,
    email: `user${i}@mail.com`,
    country: ["USA", "India", "Canada", "Germany", "UK", "France", "Japan"][Math.floor(Math.random() * 7)],
    revenue: Math.floor(Math.random() * 300) + 50, // 50 - 350
    rating: Math.floor(Math.random() * 5) + 1,     // 1 - 5
    status: Math.random() > 0.3 ? "Active" : "Inactive",
  });
}

let currentPage = 1;
const rowsPerPage = 3;
let currentSort = { key: null, asc: true };

const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");

// ------------------ PAGINATION + RENDER ------------------
function renderTable() {
    const searchText = searchInput.value.toLowerCase();
    const filtered = users.filter(u =>
        u.name.toLowerCase().includes(searchText) ||
        u.email.toLowerCase().includes(searchText) ||
        u.country.toLowerCase().includes(searchText)
    );

    const start = (currentPage - 1) * rowsPerPage;
    const pageData = filtered.slice(start, start + rowsPerPage);

    tableBody.innerHTML = "";
    pageData.forEach(user => {
        tableBody.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.country}</td>
                <td>$${user.revenue}</td>
                <td>${user.rating}</td>
                <td>${user.status}</td>
            </tr>`;
    });

    document.getElementById("pageInfo").innerText =
        `Page ${currentPage} of ${Math.ceil(filtered.length / rowsPerPage)}`;
}

document.getElementById("prevBtn").onclick = () => {
    if (currentPage > 1) { currentPage--; renderTable(); }
};

document.getElementById("nextBtn").onclick = () => {
    const searchText = searchInput.value.toLowerCase();
    const totalRows = users.filter(u =>
        u.name.toLowerCase().includes(searchText) ||
        u.email.toLowerCase().includes(searchText) ||
        u.country.toLowerCase().includes(searchText)
    ).length;

    if (currentPage < Math.ceil(totalRows / rowsPerPage)) {
        currentPage++;
        renderTable();
    }
};

// ------------------ SORTING ------------------
function sortTable(key) {
    currentSort.asc = currentSort.key === key ? !currentSort.asc : true;
    currentSort.key = key;

    users.sort((a, b) => {
        if (a[key] < b[key]) return currentSort.asc ? -1 : 1;
        if (a[key] > b[key]) return currentSort.asc ? 1 : -1;
        return 0;
    });

    renderTable();
}

// ------------------ SEARCH ------------------
searchInput.addEventListener("input", () => {
    currentPage = 1;
    renderTable();
});

// ------------------ DASHBOARD CARDS ------------------
document.getElementById("totalUsers").innerText = users.length;
document.getElementById("totalRevenue").innerText =
    "$" + users.reduce((a, b) => a + b.revenue, 0);

document.getElementById("avgRating").innerText =
    (users.reduce((a, b) => a + b.rating, 0) / users.length).toFixed(1);

document.getElementById("activeUsers").innerText =
    users.filter(u => u.status === "Active").length;

// ------------------ CHARTS ------------------
new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
        labels: users.map(u => u.name),
        datasets: [{
            label: "Revenue",
            data: users.map(u => u.revenue),
            backgroundColor: "orange"
        }]
    }
});

new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
        labels: users.map(u => u.name),
        datasets: [{
            label: "Ratings",
            data: users.map(u => u.rating),
            borderColor: "blue",
            fill: false
        }]
    }
});

new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
        labels: ["Active", "Inactive"],
        datasets: [{
            data: [
                users.filter(u => u.status === "Active").length,
                users.filter(u => u.status === "Inactive").length
            ],
            backgroundColor: ["green", "red"]
        }]
    }
});

// Initial Load
renderTable();
