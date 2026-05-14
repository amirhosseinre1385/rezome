const paletColor = document.querySelector('.palet');
const button = document.querySelector('.changeColor');
const color = document.querySelector('.box');

button.addEventListener('click', function () {
    paletColor.classList.toggle('change')
})

function changeColor(id){
    document.body.style.background = document.getElementById(id).innerHTML
};

