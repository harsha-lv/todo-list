import { Todo } from "./todo_objects.js";
import { Project, projectRepo } from "./projects.js";
import { dom } from "./dom.js";

const logic = (() => {
    const defaultProject = Project("Getting started");
    projectRepo.addProject(defaultProject);

    const createTodo = (title, description, dueDate, priority, notes, project) => {
        const tdobj = Todo(title, description, dueDate, priority, notes);
        project.addTodo(tdobj);
        dom.refreshTodo(project);
    };

    const addProject = (projectName) => {
        const projObj = Project(projectName);
        projectRepo.addProject(projObj);
        dom.refreshProject();
    };

    return { createTodo, addProject };
})();

export { logic };
