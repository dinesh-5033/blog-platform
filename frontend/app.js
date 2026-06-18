const API = "http://localhost:5000/api";

let currentUser = null;

function register() {
  fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  }).then(r => r.json()).then(alert);
}

function login() {
  fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  })
  .then(r => r.json())
  .then(data => {
    alert(data.message);
    currentUser = data.user;
  });
}

function createPost() {
  fetch(`${API}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title.value,
      content: content.value,
      author: currentUser?.username || "guest"
    })
  }).then(() => loadPosts());
}

function loadPosts() {
  fetch(`${API}/posts`)
    .then(r => r.json())
    .then(data => {
      posts.innerHTML = data.map(p => `
        <div class="post">
          <h3>${p.title}</h3>
          <p>${p.content}</p>
          <small>By ${p.author}</small>
          <br>
          <input placeholder="comment" id="c${p.id}">
          <button onclick="comment(${p.id})">Add Comment</button>
          <p>${p.comments.map(c => "💬 " + c).join("<br>")}</p>
        </div>
      `).join("");
    });
}

function comment(id) {
  const input = document.getElementById("c" + id);

  fetch(`${API}/comment/${id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ comment: input.value })
  }).then(() => loadPosts());
}

loadPosts();