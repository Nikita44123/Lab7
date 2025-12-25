// Завдання 1  

let a = document.querySelector('#inputNumberOne');
let b = document.querySelector('#inputNumberTwo');
let c = document.querySelector('#inputNumberThree');

let buttonSumNumber = document.querySelector('#buttonSumNumber');
let resultSumNumber = document.querySelector('#resultSumNumber');

buttonSumNumber.addEventListener('click', () => {
    let sum = Number(a.value) + Number(b.value) + Number(c.value);
    resultSumNumber.innerHTML = 'Результат: ' + sum;
});

// Завдання 2 

let buttonCreateCircle = document.querySelector('#buttonCreateCircle');
let containerCircle = document.querySelector('.containerCircle');

function createRandomObject() {
    let newObject = document.createElement('div');
    containerCircle.appendChild(newObject);

    let size = Math.floor(Math.random() * 60) + 40;

    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    let isCircle = Math.random() > 0.5;

    newObject.style.width = size + 'px';
    newObject.style.height = size + 'px';
    newObject.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    newObject.style.margin = '5px';
    newObject.style.borderRadius = isCircle ? '50%' : '10px';
}

buttonCreateCircle.addEventListener('click', createRandomObject);


// Завдання 3

let inputItem = document.querySelector('#inputItem');
let buttonCreateItem = document.querySelector('#buttonCreateItem');
let list = document.querySelector('ul');

buttonCreateItem.addEventListener('click', () => {
    if (inputItem.value.trim() === '') return;

    let li = document.createElement('li');
    li.className = 'styleList';
    li.innerHTML = inputItem.value;

    list.appendChild(li);
    inputItem.value = '';
});
