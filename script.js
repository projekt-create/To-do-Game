// Global variables
let tasks = [];

// Helper functions
const el = (s) => document.querySelector(s);

// 
const sun = document.querySelector('#sun');
const moon = document.querySelector('#moon');
const Body = document.querySelector('body');

// Form elements
const elForm = el('#form');
const elName = el('#name');
const elDropdawn = el('#dropdawn');
const elTags = el('#tags');
const elDescription = el('#description');

// Button elements
const elSubmit = el('#submit');
const elLowerCase = el('#unshift');
const elPop = el('#pop');
const elShift = el('#shift');
const elUppercase = el('#uppercase');

// Filter elements
const elFilterAll = el('#filters-all');
const elFilterEasy = el('#filters-easy');
const elFilterMedium = el('#filters-medium');
const elFilterHard = el('#filters-hard');
const elFilterCompleted = el('#filters-completed');
const elFilterSearch = el('#search');

// List elements
const elList = el('#list');

// Statistics elements
const elStatisticsTask = el('#statistics-task');
const elStatisticsEasy = el('#statistics-easy');
const elStatisticsMedium = el('#statistics-medium');
const elStatisticsHard = el('#statistics-hard');
const elStatisticsCompleted = el('#statistics-completed');

//prompt elements
const elPromptWrapper = el('.prompt__wrapper');
const elPrompt = el('.prompt');
const elPromptInput = el('.prompt__input');
const elBack = el('.back');

const Statistics = {
    task: 0,
    easy: 0,
    medium: 0,
    hard: 0,
    completed: 0
}

// event listeners
elSubmit.addEventListener('click', (e) => {
    e.preventDefault();

    const Task = {
        name: '',
        dropdawn: '',
        tags: '',
        description: '',
        completed: false
    }

    Task.name = elName.value.trim();
    Task.dropdawn = elDropdawn.value.trim();
    Task.tags = elTags.value.trim();
    Task.description = elDescription.value.trim();
    

    if(Task.name == '' || Task.dropdawn == '' || Task.tags == '' || Task.description == '') {
        alert('Please fill in all the fields');
        return;
    }

    const exists = tasks.some(t => t.name.trim() === Task.name.trim());

    if (exists) {
        alert("Task already exists");   
        return;
    }

    const List = document.createElement('div');
    List.setAttribute('class', 'list');
    List.innerHTML += `
    <div class="list__left">
        <div class="list__left__title">
            <p class="list__left__title__name list-name">
            ${Task.name}
            </p>
            <p class="list__left__title__difficulty list-difficulty">
            ${Task.dropdawn}
            </p>
        </div>
            <div class="list__left__task">
            <p class="list__left__task__description list-description">
            ${Task.description}
            </p>
            <p class="list__left__task__tags list-tags">
            ${Task.tags}
            </p>
        </div>
    </div>
    <div class="list__right">
        <button class="list__right__button Completed">Completed</button>
        <button class="list__right__button Undo">Undo</button>
        <button class="list__right__button Edit">Edit</button>
        <button class="list__right__button Save">Save</button>
        <button class="list__right__button Delete">Delete"</button>
    </div>
    `
    elList.appendChild(List);
    const Name = List.querySelector('.list-name');
    const Difficulty = List.querySelector('.list-difficulty');
    const Description = List.querySelector('.list-description');
    const Tags = List.querySelector('.list-tags');

    const Completed = List.querySelector('.Completed');
    const Undo = List.querySelector('.Undo');
    const Edit = List.querySelector('.Edit');
    const Save = List.querySelector('.Save');
    const Delete = List.querySelector('.Delete');


    Undo.style.display = 'none';
    Save.style.display = 'none';

    if(Difficulty.innerHTML.trim() == 'Easy') {
        Difficulty.style.cssText = `
        background: #3cff004b;
        border-radius: 20px;
        padding: 5px 12px;

        color: #3cff00;
        font-size: 15px;
        font-weight: 600;
        line-height: 18px;
        letter-spacing: 0em;
        text-align: center;
        `;
    } else if(Difficulty.innerHTML.trim() == 'Medium') {
        Difficulty.style.cssText = `
        background: #ffff004b;
        border-radius: 20px;
        padding: 5px 12px;

        color: #ffff00;
        font-size: 15px;
        font-weight: 600;
        line-height: 18px;
        letter-spacing: 0em;
        text-align: center;
        `
    } else if(Difficulty.innerHTML.trim() == 'Hard') {
        Difficulty.style.cssText = `
        background: #ff00004b;
        border-radius: 20px;
        padding: 5px 12px;

        color: #ff0000;
        font-size: 15px;
        font-weight: 600;
        line-height: 18px;
        letter-spacing: 0em;
        text-align: center;
        `;
    }

    Task.dropdawn == 'Easy' ? Statistics.easy++ : Task.dropdawn == 'Medium' ? Statistics.medium++ : Statistics.hard++;
    Statistics.task++;
    elStatisticsTask.innerHTML = Statistics.task;
    elStatisticsEasy.innerHTML = Statistics.easy;
    elStatisticsMedium.innerHTML = Statistics.medium;
    elStatisticsHard.innerHTML = Statistics.hard;
    elForm.reset();

    Completed.addEventListener('click', () => {
        List.classList.add('completed');
        Name.style.textDecoration = 'line-through';
        Difficulty.style.textDecoration = 'line-through';
        Description.style.textDecoration = 'line-through';
        Tags.style.textDecoration = 'line-through';
        Completed.style.display = 'none';
        Undo.style.display = 'flex';
        Statistics.completed++;
        elStatisticsCompleted.innerHTML = Statistics.completed;
        Task.completed = true;
    })

    Undo.addEventListener('click', () => {
        List.classList.remove('completed');
        Name.style.textDecoration = 'none';
        Difficulty.style.textDecoration = 'none';
        Description.style.textDecoration = 'none';
        Tags.style.textDecoration = 'none';
        Completed.style.display = 'flex';
        Undo.style.display = 'none';
        Statistics.completed--;
        elStatisticsCompleted.innerHTML = Statistics.completed;
        Task.completed = false;
    })

    Edit.addEventListener('click', () => {
        Completed.style.display = 'none';
        Undo.style.display = 'none';
        Save.style.display = 'flex';
        Edit.style.display = 'none';
        Name.addEventListener('click', () => {
            elPromptWrapper.style.display = 'flex';
            elPromptInput.value = Name.innerHTML;
            elPromptInput.addEventListener('change', () => {
                Name.innerHTML = elPromptInput.value
                elPromptWrapper.style.display = 'none';
            })
        })
        Description.addEventListener('click', () => {
            elPromptWrapper.style.display = 'flex';
            elPromptInput.value = Description.innerHTML;
            elPromptInput.addEventListener('change', () => {
                Description.innerHTML = elPromptInput.value
                elPromptWrapper.style.display = 'none';
            })
        })
        Tags.addEventListener('click', () => {
            elPromptWrapper.style.display = 'flex';
            elPromptInput.value = Tags.innerHTML;
            elPromptInput.addEventListener('change', () => {
                Tags.innerHTML = elPromptInput.value
                elPromptWrapper.style.display = 'none';
            })
        })
        elBack.addEventListener('click', () => {
            elPromptWrapper.style.display = 'none';
        })
    })

    Save.addEventListener('click', () => {
        Save.style.display = 'none';
        Completed.style.display = 'flex';
        Edit.style.display = 'flex';
    })

    Delete.addEventListener('click', () => {
        List.remove();
        Statistics.task--;
        if(Difficulty.innerHTML.trim() == 'Easy') {
            Statistics.easy--;
            elStatisticsEasy.innerHTML = Statistics.easy;
        } else if(Difficulty.innerHTML.trim() == 'Medium') {
            Statistics.medium--;
            elStatisticsMedium.innerHTML = Statistics.medium;
        } else if(Difficulty.innerHTML.trim() == 'Hard') {
            Statistics.hard--;
            elStatisticsHard.innerHTML = Statistics.hard;
        }
        if(Completed.style.display == 'none') {
            Statistics.completed--;
            elStatisticsCompleted.innerHTML = Statistics.completed;
        }
        elStatisticsCompleted.innerHTML = Statistics.completed;
        elStatisticsTask.innerHTML = Statistics.task;
    })

    tasks.push(Task);
    console.log(tasks);
});

elFilterSearch.addEventListener('input', () => {
    const text = elFilterSearch.value.trim().toLowerCase();
    const items = document.querySelectorAll('.list');

    items.forEach(item => {
        const name = item.querySelector('.list-name').innerText.toLowerCase();
        item.style.display = name.includes(text) ? 'flex' : 'none';
    });
});

elFilterEasy.addEventListener('click', () => {
    const items = document.querySelectorAll('.list');
    items.forEach(item => {
        const difficulty = item.querySelector('.list-difficulty').innerText.trim();
        item.style.display = difficulty === "Easy" ? "flex" : "none";
    });
});

elFilterAll.addEventListener('click', () => {
    const items = document.querySelectorAll('.list');
    items.forEach(item => item.style.display = "flex");
});

elFilterMedium.addEventListener('click', () => {
    const items = document.querySelectorAll('.list');
    items.forEach(item => {
        const difficulty = item.querySelector('.list-difficulty').innerText.trim();
        item.style.display = difficulty === "Medium" ? "flex" : "none";
    });
});

elFilterHard.addEventListener('click', () => {
    const items = document.querySelectorAll('.list');
    items.forEach(item => {
        const difficulty = item.querySelector('.list-difficulty').innerText.trim();
        item.style.display = difficulty === "Hard" ? "flex" : "none";
    });
});

elFilterCompleted.addEventListener('click', () => {
    const items = document.querySelectorAll('.list');

    items.forEach((item, index) => {
        const isDone = tasks[index].completed;
        item.style.display = isDone ? "flex" : "none";
    });
});

elUppercase.addEventListener('click', () => {
    const items = document.querySelectorAll('.list-name');
    items.forEach(item => {
        item.innerText = item.innerText.toUpperCase();
    });
});

elPop.addEventListener('click', () => {
    tasks.pop();
    const items = document.querySelectorAll('.list');
    items[items.length - 1].remove();
});

elShift.addEventListener('click', () => {
    tasks.shift();
    const items = document.querySelectorAll('.list');
    items[0].remove();
});

elLowerCase.addEventListener('click', () => {
    const items = document.querySelectorAll('.list-name');
    items.forEach(item => {
        item.innerText = item.innerText.toLowerCase();
    });
});

sun.addEventListener('click', () => {
    sun.style.display = 'none';
    moon.style.display = 'flex';
    Body.style.background = '#4c4c4cff';
});

moon.addEventListener('click', () => {
    sun.style.display = 'flex';
    moon.style.display = 'none';
    Body.style.background = '#E5E5E5';
});