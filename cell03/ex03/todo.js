document.addEventListener("DOMContentLoaded", () => {
  const newBtn = document.getElementById("newBtn");
  const listContainer = document.getElementById("ft_list");
  const COOKIE_NAME = "ft_todo_list";

  function getTodosFromCookie() {
    const cookies = document.cookie ? document.cookie.split("; ") : [];
    for (const cookie of cookies) {
      const eqIndex = cookie.indexOf("=");
      if (eqIndex === -1) continue;
      const name = cookie.substring(0, eqIndex);
      if (name === COOKIE_NAME) {
        const rawValue = cookie.substring(eqIndex + 1);
        try {
          const parsed = JSON.parse(decodeURIComponent(rawValue));
          return Array.isArray(parsed) ? parsed : [];
        } catch (err) {
          return [];
        }
      }
    }
    return [];
  }

  function saveTodosToCookie(todos) {
    const encoded = encodeURIComponent(JSON.stringify(todos));
    document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=31536000; SameSite=Lax`;
  }

  function collectTodosFromDOM() {
    const items = [];
    const children = listContainer.querySelectorAll(":scope > div");
    children.forEach((div) => {
      items.push(div.textContent);
    });
    return items;
  }

  function createTodoElement(text) {
    const itemDiv = document.createElement("div");
    itemDiv.textContent = text;

    itemDiv.addEventListener("click", () => {
      const confirmed = confirm("Do you want to remove this to-do item?");
      if (confirmed) {
        itemDiv.remove();
        saveTodosToCookie(collectTodosFromDOM());
      }
    });

    return itemDiv;
  }

  function prependTodo(text, shouldSave = true) {
    const itemDiv = createTodoElement(text);
    listContainer.prepend(itemDiv);
    if (shouldSave) {
      saveTodosToCookie(collectTodosFromDOM());
    }
  }

  newBtn.addEventListener("click", () => {
    const input = prompt("Enter a new TO DO:");
    if (input === null) return;
    const trimmed = input.trim();
    if (trimmed === "") return;
    prependTodo(trimmed, true);
  });

  // โหลดรายการจาก cookie ตอนเปิดหน้าเว็บ โดยคงลำดับรายการล่าสุดไว้บนสุด
  const savedTodos = getTodosFromCookie();
  for (let i = savedTodos.length - 1; i >= 0; i--) {
    prependTodo(savedTodos[i], false);
  }
});
