import {Todo, modifyTodo} from "./todo_objects.js";
import {Project, projectRepo} from "./projects.js";
import {dom} from "./dom.js";

const logic = (() => {
    const defaultProject = Project("Getting started");
    projectRepo.addProject(defaultProject);

    const createTodo = (title, description, dueDate, priority, notes) => {
        const tdobj = Todo(title, description, dueDate, priority, notes);
        defaultProject.addTodo(tdobj);
        dom.displayTodoCard(tdobj);
    }

    return {createTodo};
})();

export {logic}