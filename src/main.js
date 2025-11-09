import "./styles.css";

const app = document.getElementById("app");
const button = document.getElementById("button");
const ul = document.createElement("ul");
let todoId = 0;

button.addEventListener("click", () => {
  const xhr = new XMLHttpRequest();
  todoId += 1;
  const newId = ((todoId - 1) % 200) + 1;
  xhr.open("GET", `https://jsonplaceholder.typicode.com/todos/${newId}`, true);
  xhr.onreadystatechange = function () {
    if (xhr.readyState <= 3) {
      button.disabled = true;
      console.log("Request in progress...");
      setTimeout(() => {
        button.disabled = false;
      }, 200);
    } else if (xhr.readyState === 4) {
      if (xhr.status >= 200 && xhr.status < 300) {
        const data = JSON.parse(xhr.responseText);
        console.log("Data:", data);
        app.appendChild(ul);
        const li = document.createElement("li");

        li.textContent = `ID: ${data.id}, Title: ${data.title}`;
        ul.appendChild(li);
      } else {
        console.error("Error:", xhr.status, xhr.statusText);
      }
    }
  };
  xhr.send();
});
