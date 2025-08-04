import {Todo, modifyTodo} from "./todo_objects.js";
import {Project, projectRepo} from "./projects.js";
import {dom} from "./dom.js";

const logic = (() => {
    const defaultProject = Project("Getting started");
    projectRepo.addProject(defaultProject);

    const createTodo = (title, description, dueDate, priority, notes, project) => {
        const tdobj = Todo(title, description, dueDate, priority, notes);
        project.addTodo(tdobj);
        dom.refreshPage();
    }

    const addProject = (projectName) => {
        const projObj = Project(projectName);
        projectRepo.addProject(projObj);
        dom.refreshPage();
    }

    return {createTodo, addProject};
})();

export {logic}