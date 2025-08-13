const Project = (title) => {
    let todoArr = [];

    const modifyProject = (newTitle) => {
        title = newTitle;
    };

    const addTodo = (todo) => {
        todoArr.push(todo);
    };

    const removeTodo = (todo) => {
        todoArr = todoArr.filter(t => t !== todo);
    };

    const logProject = () => {
        console.log(`Project: ${title}`);
    };

    const getTodoArr = () => [...todoArr];
    
    const getTitle = () => {return title;}

    return { getTitle, modifyProject, addTodo, removeTodo, logProject, getTodoArr };
};

const projectRepo = (() => {
    let projectArr = [];

    const addProject = (project) => {
        projectArr.push(project);
    };

    const removeProject = (project) => {
        projectArr = projectArr.filter(p => p !== project);
    };

    const getProjectArr = () => [...projectArr];

    return { addProject, removeProject, getProjectArr };
})();

export { Project, projectRepo };
