// Global variables
let tasks = [];

// Helper functions
const el = (s) => document.querySelector(s);

// Form elements
const elForm = el('#form');
const elName = el('#name');
const elDropdawn = el('#dropdawn');
const elEasy = el('#easy');
const elMedium = el('#medium');
const elHard = el('#hard');
const elTags = el('#tags');
const elDescription = el('#description');
const elValue = el('.value');

// Button elements
const elSubmit = el('#submit');
const elUnshift = el('#unshift');
const elPop = el('#pop');
const elShift = el('#shift');
const elUppercase = el('#uppercase');

// Filter elements
const elAll = el('#filter-all');
const elFilterEasy = el('#filter-easy');
const elFilterMedium = el('#filter-medium');
const elFilterHard = el('#filter-hard');
const elFilterCompleted = el('#filter-completed');
const elFilterSearch = el('#search');

// List elements
const elList = el('#list');

// Statistics elements
const elStatisticsTask = el('#statistics-task');
const elStatisticsEasy = el('#statistics-easy');
const elStatisticsMedium = el('#statistics-medium');
const elStatisticsHard = el('#statistics-hard');
const elStatisticsCompleted = el('#statistics-completed');

// Counters variables
let Alltask = 0;
let Easytask = 0;
let Mediumtask = 0;
let Hardtask = 0;
let Completedtask = 0;

console.log(elDropdawn.value);

elDropdawn.addEventListener('click', () => {
    elEasy.style.display = 'flex';
    elMedium.style.display = 'flex';
    elHard.style.display = 'flex';
    elValue.style.display = 'none';

    elDropdawn.style.gap = '10px';

    elEasy.addEventListener('click', () => {
        elDropdawn.value = 'easy';
    });

    elMedium.addEventListener('click', () => {
        elDropdawn.value = 'medium';
    });

    elHard.addEventListener('click', () => {
        elDropdawn.value = 'hard';
    });

    if (elDropdawn.value === 'easy') {
        elMedium.style.display = 'none';
        elHard.style.display = 'none';
    } else if (elDropdawn.value === 'medium') {
        elEasy.style.display = 'none';
        elHard.style.display = 'none';
    } else if (elDropdawn.value === 'hard') {
        elEasy.style.display = 'none';
        elMedium.style.display = 'none';
    }

    elDropdawn.style.gap = '0px';
    return elDropdawn.value;
});

elName.addEventListener('input', () => {
    if (elName.value.length > 0 && elName.value.length <= 20) {}else{
        elName.value = elName.value.slice(0, 20);
    }
});

elTags.addEventListener('input', () => {
    if (elTags.value.length > 0 && elTags.value.length <= 20) {}else{
        elTags.value = elTags.value.slice(0, 20);
    }
});

elDescription.addEventListener('input', () => {
    if (elDescription.value.length > 0 && elDescription.value.length <= 20) {}else{
        elDescription.value = elDescription.value.slice(0, 20);
    }
});

// Event listeners
elSubmit.addEventListener('click', (e) => {
    e.preventDefault();
    const List = document.createElement('div');
    List.setAttribute('class', 'list');
    List.innerHTML += `
        <div class="list__left">
            <div class="list__left__title">
                <p class="list__left__title__name" id="list-name">
                ${elName.value.trim()}
                </p>
                <p class="list__left__title__difficulty" id="list-difficulty">
                ${elDropdawn.value == 'easy' ? 'Easy' : elDropdawn.value == 'medium' ? 'Medium' : 'Hard'}
                </p>
            </div>
            <div class="list__left__task">
                <p class="list__left__task__description" id="list-description">
                ${elDescription.value.trim()}
                </p>
                <p class="list__left__task__tags" id="list-tags">
                ${elTags.value.trim()}
                </p>
            </div>
            </div>
        <div class="list__right">
            <button class="list__right__button" id="Completed">Completed</button>
            <button class="list__right__button" id="Undo">Undo</button>
            <button class="list__right__button" id="Edit">Edit</button>
            <button class="list__right__button" id="Save">Save</button>
            <button class="list__right__button" id="Delete">Delete</button>
        </div>
    `;
    elList.appendChild(List);
    const elListName = elList.lastElementChild.querySelector('.list__left__title__name');
    const elListDifficulty = elList.lastElementChild.querySelector('.list__left__title__difficulty');
    const elListDescription = elList.lastElementChild.querySelector('.list__left__task__description');
    const elListTags = elList.lastElementChild.querySelector('.list__left__task__tags');
    const elCompleted = elList.lastElementChild.querySelector('#Completed');
    const elUndo = elList.lastElementChild.querySelector('#Undo');
    const elEdit = elList.lastElementChild.querySelector('#Edit');
    const elSave = elList.lastElementChild.querySelector('#Save');
    const elDelete = elList.lastElementChild.querySelector('#Delete');

    Alltask++;
    if (elDropdawn.value === 'easy') {
        Easytask++;
    } else if (elDropdawn.value === 'medium') {
        Mediumtask++;
    } else if (elDropdawn.value === 'hard') {
        Hardtask++;
    }

    elUndo.style.display = 'none';
    elSave.style.display = 'none';

    elStatisticsTask.textContent = Alltask;
    elStatisticsEasy.textContent = Easytask;
    elStatisticsMedium.textContent = Mediumtask;
    elStatisticsHard.textContent = Hardtask;

    elListDifficulty.style.cssText = `
        background: ${elDropdawn.value == 'easy' ? '#00ff004d' : elDropdawn.value == 'medium' ? '#ffff0046' : '#ff000046'};
        color: ${elDropdawn.value == 'easy' ? '#00ff00' : elDropdawn.value == 'medium' ? '#ffff00' : '#ff0000'};
        border-radius: 10px;
        padding: 5px 12px;
        font-size: 15px;
        font-weight: 600;
        line-height: 18px;
        letter-spacing: 0em;
        text-align: center;
    `;

    elCompleted.addEventListener('click', () => {
        elListName.style.textDecoration = 'line-through';
        elListDifficulty.style.textDecoration = 'line-through';
        elListDescription.style.textDecoration = 'line-through';
        elListTags.style.textDecoration = 'line-through';
        elCompleted.style.display = 'none';
        elUndo.style.display = 'flex';
        elEdit.style.display = 'none';
        elSave.style.display = 'none';
        Completedtask++;
        elStatisticsCompleted.textContent = Completedtask;
    });

    elUndo.addEventListener('click', () => {
        elListName.style.textDecoration = 'none';
        elListDifficulty.style.textDecoration = 'none';
        elListDescription.style.textDecoration = 'none';
        elListTags.style.textDecoration = 'none';
        elCompleted.style.display = 'flex';
        elUndo.style.display = 'none';
        elEdit.style.display = 'flex';
        elSave.style.display = 'none';
        Completedtask--;
        elStatisticsCompleted.textContent = Completedtask;
    });

    elEdit.addEventListener('click', () => {
        elCompleted.style.display = 'none';
        elUndo.style.display = 'none';
        elEdit.style.display = 'none';
        elSave.style.display = 'flex';
    });

    elSave.addEventListener('click', () => {
        elCompleted.style.display = 'flex';
        elUndo.style.display = 'none';
        elEdit.style.display = 'flex';
        elSave.style.display = 'none';
    });

    elDelete.addEventListener('click', () => {
        List.remove();
        Alltask--;
        if (elDropdawn.value === 'easy') {
            Easytask--;
        } else if (elDropdawn.value === 'medium') {
            Mediumtask--;
        } else if (elDropdawn.value === 'hard') {
            Hardtask--;
        }
        elStatisticsTask.textContent = Alltask;
        elStatisticsEasy.textContent = Easytask;
        elStatisticsMedium.textContent = Mediumtask;
        elStatisticsHard.textContent = Hardtask;
    });


    elName.value = '';
    elDescription.value = '';
    elTags.value = '';
    elDropdawn.value = '';
    elEasy.style.display = 'none';
    elMedium.style.display = 'none';
    elHard.style.display = 'none';
    elValue.style.display = 'flex'; 
});

