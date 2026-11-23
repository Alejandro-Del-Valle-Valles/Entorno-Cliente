const CLEAN_BTN = document.getElementById('clean');
const DIV_CONTAINER = document.getElementById('container');
const DIV_RESULT = document.getElementById('result');

if(CLEAN_BTN) {
    CLEAN_BTN.addEventListener('click', () => {
        DIV_RESULT.innerHTML = '';
    });
}

if(DIV_CONTAINER) {
    DIV_CONTAINER.addEventListener('mouseover', () => {
        DIV_RESULT.innerHTML += 'El raton ha entrado en el div<br>';
    });

    DIV_CONTAINER.addEventListener('mouseout', () => {
        DIV_RESULT.innerHTML += 'El ratón ha salido del div<br>';
    });

    DIV_CONTAINER.addEventListener('click', () => {
        DIV_RESULT.innerHTML += 'Se ha hecho click en el div<br>';
    });

    DIV_CONTAINER.addEventListener('mousedown', () => {
        DIV_RESULT.innerHTML += 'Se ha pulsado un botón del ratón.<br>';
    });

    DIV_CONTAINER.addEventListener('mouseup', () => {
        DIV_RESULT.innerHTML += 'Se ha liberado el botón.<br>';
    });
}