const Todo = (title, description, dueDate, priority, notes) => {
    let completedStatus = false;
    return {title, description, dueDate, priority, completedStatus, notes};
};

const modifyTodo = (todoObject) => {
    const title = (newTitle) => {
        todoObject.title=newTitle;
    };

    const description = (newDescription) => {
        todoObject.description=newDescription;
    };

    const dueDate = (newDueDate) => {
        todoObject.dueDate = newDueDate;
    };

    const priority = (newPriority) => {
        todoObject.priority = newPriority;
    };

    const notes = (newNotes) => {
        todoObject.notes = newNotes;
    };
    
    const toggleCompletedStatus = () => {
        todoObject.completedStatus = !todoObject.completedStatus;
    }

    return { title, description, dueDate, priority, notes, checklist, toggleCompletedStatus };
};

export {Todo, modifyTodo,};