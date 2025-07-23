import {logic} from "./logic.js"
const header = document.querySelector("header");
const nameDialog = document.querySelector("#name-dialog");
const nameFormSubmit = document.querySelector("#submit-name");
const newTodoButton = document.querySelector("#new-todo");
const main = document.querySelector("main");
const newTodoDialog = document.querySelector("#todo");
const submitTodoButton = document.querySelector("#submit-todo");
const contentDiv = document.querySelector(".content");
const closeTodoButton = document.querySelector("#todo-close");
const todoForm = newTodoDialog.querySelector("form");

const dom = (() => {
    const getName = () => {
        nameDialog.showModal();

        nameFormSubmit.addEventListener("click", (e) => {
            e.preventDefault();
            const name=document.querySelector("#full-name").value;
            nameDialog.close();
            const nameElement = document.createElement("div");
            nameElement.textContent = `Welcome ${name}`;
            header.appendChild(nameElement);
        });
    };

    const displayTodoCard = (todo) => {
        const todoCard = document.createElement("div");
        todoCard.classList.add("todo-card");
        contentDiv.appendChild(todoCard);

        const todoTitle = document.createElement("div");
        todoTitle.innerHTML=`${todo.title}`;
        todoTitle.classList.add("todo-card-title");
        todoCard.appendChild(todoTitle);

        const todoDesc = document.createElement("div");
        todoDesc.innerHTML=`${todo.description}`;
        todoDesc.classList.add("todo-card-description");
        todoCard.appendChild(todoDesc);

        const todoDate = document.querySelector("div");
        todoDate.innerHTML=`${todo.dueDate}`;
        todoDate.classList.add("todo-card-duedate");
        todoCard.appendChild(todoDate);

        const todoPriority = document.createElement("div");
        todoPriority.innerHTML = `${todo.priority}`;
        todoPriority.classList.add("todo-card-priority");
        todoCard.appendChild(todoPriority);

        // if (notes!==null){
        //     const todoNotes = document.createElement("div");
        //     todoNotes.innerHTML = todo.notes ? `${todo.notes}` : "";
        //     todoNotes.classList.add("todo-card-notes");
        //     todoCard.appendChild(todoNotes);
        // }
    }

    return {getName, displayTodoCard};
})();

newTodoButton.addEventListener("click", (e) => {
    newTodoDialog.showModal();

    todoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.querySelector("#todo-title").value;
        const description = document.querySelector("#todo-description").value;
        const dueDate = document.querySelector("#due-date").value;
        const priority = document.querySelector('input[name="priority"]:checked').value;
        const notes = document.querySelector("#todo-notes").value;
        logic.createTodo(title, description, dueDate, priority, notes || null);
        newTodoDialog.close();
    });

    closeTodoButton.addEventListener("click", () => {
        newTodoDialog.close();
    })
});

export {dom}

