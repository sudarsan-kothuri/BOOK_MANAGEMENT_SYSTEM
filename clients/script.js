const API_URL = "http://localhost:8800/api";

// ---------------- REGISTER ----------------
async function registerUser() {
  const name = document.getElementById("regName")?.value.trim();
  const email = document.getElementById("regEmail")?.value.trim();
  const password = document.getElementById("regPassword")?.value.trim();
  const message = document.getElementById("registerMessage");

  if (!name || !email || !password) {
    message.textContent = "Please fill all fields";
    return;
  }

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (response.ok) {
      message.style.color = "green";
      message.textContent = data.message || "Registered successfully";
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1000);
    } else {
      message.style.color = "red";
      message.textContent = data.message || "Registration failed";
    }
  } catch (error) {
    message.style.color = "red";
    message.textContent = "Server error";
    console.error("Register error:", error);
  }
}

// ---------------- LOGIN ----------------
async function loginUser() {
  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value.trim();
  const message = document.getElementById("loginMessage");

  if (!email || !password) {
    message.textContent = "Please enter email and password";
    return;
  }

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok && data.token) {
      localStorage.setItem("token", data.token);
      message.style.color = "green";
      message.textContent = "Login successful";
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 700);
    } else {
      message.style.color = "red";
      message.textContent = data.message || "Login failed";
    }
  } catch (error) {
    message.style.color = "red";
    message.textContent = "Server error";
    console.error("Login error:", error);
  }
}

// ---------------- LOGOUT ----------------
function logoutUser() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

// ---------------- LOAD BOOKS ----------------
async function loadBooks() {
  const tableBody = document.getElementById("bookTableBody");
  if (!tableBody) return;

  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  try {
    const response = await fetch(`${API_URL}/books`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to fetch books");
      return;
    }

    tableBody.innerHTML = "";

    if (data.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="4">No books found</td>
        </tr>
      `;
      return;
    }

    data.forEach((book) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.year}</td>
        <td>
            <button onclick="editBook('${book._id}', '${book.title}', '${book.author}', '${book.year}')">Edit</button>
            <button class="delete-btn" onclick="deleteBook('${book._id}')">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  } catch (error) {
    console.error("Load books error:", error);
    alert("Server error while loading books");
  }
}

// ---------------- ADD BOOK ----------------
async function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const year = document.getElementById("year").value;
  const token = localStorage.getItem("token");

  if (!title || !author || !year) {
    alert("Fill all fields");
    return;
  }

  if (editingId) {
    // UPDATE BOOK
    await fetch(`${API_URL}/books/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, author, year })
    });

    editingId = null;
    document.querySelector(".book-form button").innerText = "Add Book";
  } else {
    // ADD BOOK
    await fetch(`${API_URL}/books`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, author, year })
    });
  }

  // Clear inputs
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("year").value = "";

  loadBooks();
}

// ---------------- DELETE BOOK ----------------
async function deleteBook(bookId) {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(`${API_URL}/books/${bookId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (response.ok) {
      loadBooks();
    } else {
      alert(data.message || "Failed to delete book");
    }
  } catch (error) {
    console.error("Delete book error:", error);
    alert("Server error while deleting book");
  }
}

// ---------------- EDIT BOOK ----------------
let editingId = null;

// CLICK EDIT
function editBook(id, title, author, year) {
  document.getElementById("title").value = title;
  document.getElementById("author").value = author;
  document.getElementById("year").value = year;

  editingId = id;

  document.querySelector(".book-form button").innerText = "Update Book";
}