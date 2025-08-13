import { logic } from "./logic.js";
import { projectRepo } from "./projects.js";
import { formatDistanceToNow } from "date-fns";

import blueCircle from "./images/blue_circle.svg";
import yellowCircle from "./images/yellow_circle.svg";
import redCircle from "./images/red_circle.svg";
import editBtn from "./images/edit.svg";
import unchecked from "./images/unchecked.svg";
import check from "./images/check.svg";
import delImg from "./images/delete.svg";
import editWhite from "./images/edit_white.svg";
import deleteWhite from "./images/delete_white.svg";

const header = document.querySelector("header");
const nameDialog = document.querySelector("#name-dialog");
const nameFormSubmit = document.querySelector("#submit-name");
const newTodoButton = document.querySelector("#new-todo");
const newTodoDialog = document.querySelector("#todo");
const closeTodoButton = document.querySelector("#todo-close");
const todoForm = newTodoDialog.querySelector("#todo-form");
const addProjDialog = document.querySelector("#add-project");
const projectCards = document.querySelector(".project-cards");
const addProjBtn = document.querySelector(".add-project-btn");
const closeProjDialog = document.querySelector("#proj-dialog-close");
const projForm = document.querySelector("#proj-form");
const contentDiv = document.querySelector(".content");
const editTodoDialog = document.querySelector("#edit-todo");
const editTodoForm = document.querySelector("#edit-todo-form");

const dom = (() => {
    let activeProject = null;

    const getName = () => {
        nameDialog.showModal();
        nameFormSubmit.addEventListener("click", (e) => {
            e.preventDefault();
            const name = document.querySelector("#full-name").value;
            nameDialog.close();
            const nameElement = document.createElement("div");
            nameElement.textContent = `Welcome ${name}`;
            header.appendChild(nameElement);
        });
    };

    const refreshProject = () => {
        const projectArr = projectRepo.getProjectArr();
        const prevActiveProject = activeProject;
        projectCards.innerHTML = "";

        projectArr.forEach((proj) => {
            const projDiv = document.createElement("div");
            projDiv.classList.add("proj-div");

            const titleSpan = document.createElement("span");
            titleSpan.className = "project-title-text";
            titleSpan.textContent = proj.getTitle();
            projDiv.appendChild(titleSpan);

            const editImg = document.createElement("img");
            editImg.src = editWhite;
            editImg.classList.add("edit-icon");
            editImg.style.marginLeft = "auto";
            editImg.style.marginRight = "0.5rem";
            editImg.style.cursor = "pointer";
            editImg.addEventListener("click", (e) => {
                e.stopPropagation();
                const newTitle = prompt("Edit project name:", proj.getTitle());
                if (newTitle && newTitle.trim() !== "") {
                    proj.modifyProject(newTitle.trim());
                    refreshProject();
                }
            });
            projDiv.appendChild(editImg);

            const deleteImg = document.createElement("img");
            deleteImg.src = deleteWhite;
            deleteImg.classList.add("todo-delete-img");
            deleteImg.style.cursor = "pointer";
            deleteImg.addEventListener("click", (e) => {
                e.stopPropagation();
                if (confirm(`Delete project "${proj.getTitle()}"? This cannot be undone.`)) {
                    projectRepo.removeProject(proj);
                    if (activeProject === proj) activeProject = null;
                    refreshProject();
                }
            });
            projDiv.appendChild(deleteImg);

            projDiv.addEventListener("click", () => {
                document.querySelectorAll(".proj-div").forEach(d => d.classList.remove("active"));
                projDiv.classList.add("active");
                activeProject = proj;
                refreshTodo(proj);
            });

            projectCards.appendChild(projDiv);

            if (proj === prevActiveProject) {
                projDiv.classList.add("active");
                activeProject = proj;
            }
        });

        if (!activeProject && projectArr.length > 0) {
            activeProject = projectArr[0];
            projectCards.firstChild.classList.add("active");
        }

        refreshTodo(activeProject);
    };
    
    const refreshTodo = (project) => {
        contentDiv.innerHTML = "";
        if (!project) return;

        project.getTodoArr().forEach((todo) => {
            const todoCard = document.createElement("div");
            todoCard.classList.add("todo-card");
            todoCard.setAttribute("data-priority", todo.priority);

            const checkboxImg = document.createElement("img");
            checkboxImg.classList.add("todo-checkbox-img");
            checkboxImg.src = todo.completedStatus ? check : unchecked;
            checkboxImg.alt = todo.completedStatus ? "Completed" : "Not completed";
            checkboxImg.style.cursor = "pointer";
            checkboxImg.addEventListener("click", () => {
                todo.completedStatus = !todo.completedStatus;
                checkboxImg.src = todo.completedStatus ? check : unchecked;
                todoCard.classList.toggle("completed", todo.completedStatus);
            });
            todoCard.appendChild(checkboxImg);

            const headerRow = document.createElement("div");
            headerRow.className = "todo-card-header";

            const titleDiv = document.createElement("div");
            titleDiv.className = "todo-card-title";
            titleDiv.textContent = todo.title;

            const actionsDiv = document.createElement("div");
            actionsDiv.className = "todo-card-actions";

            const editTodoImg = document.createElement("img");
            editTodoImg.src = editBtn;
            editTodoImg.classList.add("edit-icon");
            editTodoImg.addEventListener("click", () => {
                document.querySelector("#edit-todo-form #todo-title").value = todo.title;
                document.querySelector("#edit-todo-form #todo-description").value = todo.description;
                document.querySelector("#edit-todo-form #due-date").value =
                    todo.dueDate instanceof Date
                        ? todo.dueDate.toISOString().split("T")[0]
                        : todo.dueDate;
                document.querySelector(
                    `#edit-todo-form input[name="priority"][value="${todo.priority}"]`
                ).checked = true;
                document.querySelector("#edit-todo-form #todo-notes").value = todo.notes || "";
                editTodoDialog.showModal();

                const onSubmitEdit = (e) => {
                    e.preventDefault();
                    todo.title = document.querySelector("#edit-todo-form #todo-title").value;
                    todo.description = document.querySelector("#edit-todo-form #todo-description").value;
                    todo.dueDate = new Date(document.querySelector("#edit-todo-form #due-date").value);
                    todo.priority = document.querySelector(
                        '#edit-todo-form input[name="priority"]:checked'
                    ).value;
                    todo.notes = document.querySelector("#edit-todo-form #todo-notes").value;
                    editTodoDialog.close();
                    refreshTodo(project);
                    editTodoForm.removeEventListener("submit", onSubmitEdit);
                };

                editTodoForm.addEventListener("submit", onSubmitEdit);
            });
            actionsDiv.appendChild(editTodoImg);

            const priorityImg = document.createElement("img");
            priorityImg.classList.add("priority-icon");
            priorityImg.src =
                todo.priority === "high"
                    ? redCircle
                    : todo.priority === "medium"
                    ? yellowCircle
                    : blueCircle;
            actionsDiv.appendChild(priorityImg);

            const deleteTodoImg = document.createElement("img");
            deleteTodoImg.src = delImg;
            deleteTodoImg.classList.add("todo-delete-img");
            deleteTodoImg.style.cursor = "pointer";
            deleteTodoImg.addEventListener("click", () => {
                if (confirm(`Delete todo "${todo.title}"? This cannot be undone.`)) {
                    project.removeTodo(todo);
                    refreshTodo(project);
                }
            });
            actionsDiv.appendChild(deleteTodoImg);

            headerRow.appendChild(titleDiv);
            headerRow.appendChild(actionsDiv);
            todoCard.appendChild(headerRow);

            const descDiv = document.createElement("div");
            descDiv.classList.add("todo-card-description");
            descDiv.textContent = todo.description;
            todoCard.appendChild(descDiv);

            const dateDiv = document.createElement("div");
            dateDiv.classList.add("todo-card-duedate");
            dateDiv.textContent = `Due: ${formatDistanceToNow(todo.dueDate)}`;
            todoCard.appendChild(dateDiv);

            if (todo.notes) {
                const notesDiv = document.createElement("div");
                notesDiv.classList.add("todo-card-notes");
                notesDiv.textContent = todo.notes;
                todoCard.appendChild(notesDiv);
            }

            contentDiv.appendChild(todoCard);
        });
    };

    newTodoButton.addEventListener("click", () => {
        newTodoDialog.showModal();
        setMinDate();
    });

    todoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.querySelector("#todo-title").value;
        const description = document.querySelector("#todo-description").value;
        const dueDate = new Date(document.querySelector("#due-date").value);
        const priority = document.querySelector('input[name="priority"]:checked').value;
        const notes = document.querySelector("#todo-notes").value;
        const project = activeProject;
        if (!project) return;
        logic.createTodo(title, description, dueDate, priority, notes, project);
        newTodoDialog.close();
        todoForm.reset();
    });

    closeTodoButton.addEventListener("click", () => newTodoDialog.close());
    addProjBtn.addEventListener("click", () => addProjDialog.showModal());
    projForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const projectName = document.querySelector("#project-name").value;
        logic.addProject(projectName);
        addProjDialog.close();
    });
    closeProjDialog.addEventListener("click", () => addProjDialog.close());

    function setMinDate() {
        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, "0");
        const dd = String(now.getDate()).padStart(2, "0");
        document.querySelector("#due-date").setAttribute("min", `${yyyy}-${mm}-${dd}`);
    }

    return { getName, refreshProject, refreshTodo };
})();

export { dom };
