const input = document.getElementById("todo-input");
const addButton = document.getElementById("add-btn");
const todoItems = document.getElementById("list-item");

addButton.addEventListener("click",()=>{
    const items = input.value.trim();
    if (items === "") return;
    const lisItems = document.createElement("li");
    lisItems.classList ="todo-items"
    lisItems.innerHTML =`
    <span>${items}</span>
    <div>
    <i class="fas fa-check" onclick="toggleDone(this)"></i>
      <i class="fas fa-trash" onclick="deleteItem(this)"></i>
      </div>
    `;
    todoItems.appendChild(lisItems);
    input.value = "";
});

function toggleDone(el){
    el.parentElement.parentElement.classList.toggle("done");
}

function deleteItem(el){
    const item = el.parentElement.parentElement;
    item.style.animation = "fadeOut 0.4s ease forwards";
    setTimeout(()=> item.remove(), 400)
}