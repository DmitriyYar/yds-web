const users = [
  // { id: 1, name: "<img src=x onerror=\"alert('XSS')\">", email: "anna@example.com", age: 34 },
  { id: 1, name: "Анна", email: "anna@example.com", age: 34 },
  { id: 2, name: "Иван", email: "ivan@example.com", age: 27 },
  { id: 3, name: "Дима", email: "dima@example.com", age: 48 },
  { id: 4, name: "Лена", email: "lena@example.com", age: 20 },
  { id: 5, name: "Мария", email: "mariy@example.com", age: 29 },
];

const tbody = document.getElementById("users-table__tbody");
/*
// 1. Вариант
users.forEach((user) => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.email}</td>
    <td>${user.age}</td>
    <td><button class="delete-btn btn-del" id="${user.id}">x</button></td>
  `;
  tbody.appendChild(tr);
});

// 2. Вариант
users.forEach((user) => {
  tbody.insertAdjacentHTML(
    "beforeend",
    `
    <tr>
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.age}</td>
      <td><button class="delete-btn btn-del" id="${user.id}">x</button></td>
    </tr>
  `,
  );
});

// 3. Вариант
const html = users
  .map(
    (user) => `
  <tr>
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.email}</td>
    <td>${user.age}</td>
    <td><button class="delete-btn btn-del" id="${user.id}">x</button></td>
  </tr>
`,
  )
  .join("");

tbody.insertAdjacentHTML("beforeend", html);

*/

// 1. Вариант. Защита от XSS атак.
function escapeHtml(unsafe) {
  if (unsafe == null) return "";
  return String(unsafe)
    .replace(/&/g, "&amp;") // сначала &, иначе будет «двойное» экранирование
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;") // для атрибутов
    .replace(/'/g, "&#39;"); // для атрибутов с одинарными кавычками
}

const html_xss = users
  .map(
    (user) => `
  <tr>
    <td>${escapeHtml(user.id)}</td>
    <td>${escapeHtml(user.name)}</td>
    <td>${escapeHtml(user.email)}</td>
    <td>${escapeHtml(user.age)}</td>
    <td><button class="delete-btn btn-del" id="${user.id}">x</button></td>
  </tr>
`,
  )
  .join("");

tbody.insertAdjacentHTML("beforeend", html_xss);

/*
// 2. Вариант. Защита от XSS атак.
const fragment = document.createDocumentFragment();
users.forEach((user) => {
  const tr = document.createElement("tr");
  const tdId = document.createElement("td");
  tdId.textContent = user.id;

  const tdName = document.createElement("td");
  tdName.textContent = user.name;

  const tdEmail = document.createElement("td");
  tdEmail.textContent = user.email;

  const tdAge = document.createElement("td");
  tdAge.textContent = user.age;

  const tdActions = document.createElement("td");
  const button = document.createElement("button");
  button.className = "delete-btn btn-del";
  button.id = String(user.id);
  button.textContent = "x";
  tdActions.appendChild(button);

  tr.append(tdId, tdName, tdEmail, tdAge, tdActions);
  fragment.appendChild(tr);
});

tbody.appendChild(fragment);
*/
