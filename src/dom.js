import {logic} from "./logic.js"
import {Project, projectRepo} from "./projects.js"
import {formatDistanceToNow} from "date-fns";

const header = document.querySelector("header");
const nameDialog = document.querySelector("#name-dialog");
const nameFormSubmit = document.querySelector("#submit-name");
const newTodoButton = document.querySelector("#new-todo");
const main = document.querySelector("main");
const newTodoDialog = document.querySelector("#todo");
const submitTodoButton = document.querySelector("#submit-todo");
const contentDiv = document.querySelector(".content");
const closeTodoButton = document.querySelector("#todo-close");
const todoForm = newTodoDialog.querySelector("#todo-form");
const addProjDialog = document.querySelector("#add-project");
const projectCards = document.querySelector(".project-cards");
const addProjBtn = document.querySelector(".add-project-btn");
const submitProj = document.querySelector("#submit-proj");
const closeProjDialog = document.querySelector("#proj-dialog-close");
const projForm = document.querySelector("#proj-form");


import blueCircle from "./images/blue_circle.svg";
import yellowCircle from "./images/yellow_circle.svg";
import redCircle from "./images/red_circle.svg";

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

    const refreshProject = () => {
        const projectArr = projectRepo.getProjectArr();
        projectCards.innerHTML="";

        projectArr.forEach((proj) => {
            const projTitleDiv = document.createElement("div");
            projTitleDiv.classList.add("proj-div");
            projTitleDiv.innerHTML = `${proj.title}`;
            projectCards.appendChild(projTitleDiv);

            projTitleDiv.addEventListener('click', () => {
                // Remove active class from all project divs
                document.querySelectorAll('.proj-div').forEach(div => {
                    div.classList.remove('active');
                });
                projTitleDiv.classList.add('active');
                refreshTodo(getActiveProject());
            });
        });

        const firstProject = document.querySelector('.proj-div');
        if (firstProject) {
            firstProject.classList.add('active');
        }
    };

    const refreshTodo = (project) => {
        contentDiv.innerHTML='';
        const todoArr = project.getTodoArr();

        todoArr.forEach((todo)=> {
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
        
            const todoDate = document.createElement("div");
            todoDate.innerHTML=`Due: ${formatDistanceToNow(todo.dueDate)}`;
            todoDate.classList.add("todo-card-duedate");
            todoCard.appendChild(todoDate);
        
            const priorityIcon = document.createElement("img");
            priorityIcon.classList.add("priority-icon");
            switch(todo.priority){
                case "high":
                    priorityIcon.src=redCircle
                    break;
                case "medium":
                    priorityIcon.src=yellowCircle;
                    break;
                case "low": 
                    priorityIcon.src=blueCircle;
                    break;
            }
            todoCard.appendChild(priorityIcon);
            todoCard.setAttribute('data-priority', todo.priority);
        })
    }
    return {getName, refreshProject, refreshTodo};
})();

newTodoButton.addEventListener("click", () => {
    newTodoDialog.showModal();

    setMinDate();
});

const getActiveProject = () => {
    const projectTitle = document.querySelector(".active");
    const projectArr = projectRepo.getProjectArr();
    return projectArr.find(proj => proj.title===projectTitle.innerHTML);
}


todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.querySelector("#todo-title").value;
    const description = document.querySelector("#todo-description").value;
    const dueDate = new Date(`${document.querySelector("#due-date").value}`);
    const priority = document.querySelector('input[name="priority"]:checked').value;
    const notes = document.querySelector("#todo-notes").value;
    logic.createTodo(title, description, dueDate, priority, notes || null, getActiveProject());
    newTodoDialog.close();
});

closeTodoButton.addEventListener("click", () => {
    newTodoDialog.close();
})

addProjBtn.addEventListener("click", () => {
    addProjDialog.showModal();
})

projForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const projectName = document.querySelector("#project-name").value;
    logic.addProject(projectName);
    addProjDialog.close();
})

closeProjDialog.addEventListener("click", () => {
    addProjDialog.close();
})

function setMinDate(){
    const year = new Date().getFullYear();
    const month = String(new Date().getMonth()+1).padStart(2, '0');
    const day = String(new Date().getDate()).padStart(2, '0');
    const str = `${year}-${month}-${day}`;
    
    document.querySelector("#due-date").setAttribute('min', str);
}

export {dom}

