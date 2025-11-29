export const API = "https://6915405684e8bd126af9399d.mockapi.io/user";

// GET ALL
export async function getUsers() {
  const res = await fetch(API);
  return res.json();
}

// GET ONE
export async function getUser(id) {
  const res = await fetch(`${API}/${id}`);
  return res.json();
}

// CREATE
export async function createUser(data) {
  const res = await fetch(API, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data),
  });
  return res.json();
}

// UPDATE
export async function updateUser(id, data) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data),
  });
  return res.json();
}

// DELETE
export async function deleteUser(id) {
  return fetch(`${API}/${id}`, {
    method: "DELETE",
  });
}