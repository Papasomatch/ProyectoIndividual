document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const priorityInput = document.getElementById('priorityInput'); // NUEVO
    const addButton = document.getElementById('addButton');
    const taskList = document.getElementById('taskList');
    const pendingCountSpan = document.getElementById('pendingCount');
    const clearAllButton = document.getElementById('clearAllButton'); // NUEVO
    const feedbackMessage = document.getElementById('feedback-message'); // NUEVO


    function showFeedback(message) {
        feedbackMessage.textContent = message;
        feedbackMessage.classList.add('feedback-show');
        
        setTimeout(() => {
            feedbackMessage.classList.remove('feedback-show');
        }, 3000);
    }

    function updatePendingCount() {
        const pendingTasks = taskList.querySelectorAll('li:not(.completed)').length;
        pendingCountSpan.textContent = pendingTasks;
        
        if (taskList.children.length === 0) {
            clearAllButton.style.display = 'none';
        } else {
            clearAllButton.style.display = 'block';
        }
    }

    function createTaskElement(taskText, priority) { 
        const li = document.createElement('li');
        li.textContent = taskText;
        
        li.classList.add(priority);

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Eliminar';
        deleteButton.classList.add('delete-btn');

        deleteButton.addEventListener('click', (e) => {
            e.stopPropagation();
            taskList.removeChild(li);
            updatePendingCount();
            showFeedback(`❌ Tarea eliminada: "${taskText.substring(0, 20)}..."`); 
        });

        li.addEventListener('click', () => {
            li.classList.toggle('completed');
            updatePendingCount();
            
            if (li.classList.contains('completed')) {
                 showFeedback(`✅ Tarea completada: "${taskText.substring(0, 20)}..."`);
            } else {
                 showFeedback(`🔄 Tarea reactivada.`);
            }
        });

        li.appendChild(deleteButton);
        return li;
    }

    function addTask() {
        const taskText = taskInput.value.trim();
        const taskPriority = priorityInput.value; 

        if (taskText !== '') {
            const newTask = createTaskElement(taskText, taskPriority);
            taskList.appendChild(newTask);
            
            taskInput.value = '';
            taskInput.focus();
            updatePendingCount();
            showFeedback(`Tarea añadida con prioridad: ${taskPriority.toUpperCase()}`);
        }
    }

    addButton.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    
    clearAllButton.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que quieres eliminar TODAS las tareas? Esta acción es irreversible.')) {
            taskList.innerHTML = ''; 
            updatePendingCount();
            showFeedback('🗑️ ¡Todas las tareas han sido eliminadas!');
        }
    });
    
    taskList.appendChild(createTaskElement('Comprar víveres', 'media'));
    taskList.appendChild(createTaskElement('Terminar de lavar', 'alta'));
    taskList.appendChild(createTaskElement('Llamar al médico', 'baja'));

    updatePendingCount();
});