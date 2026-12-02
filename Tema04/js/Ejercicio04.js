const NAME_IN = document.getElementById('name');
const SURNAME_IN = document.getElementById('surname');
const DIRECTION_IN = document.getElementById('direction');
const NUM_IN = document.getElementById('num');
const REGISTER_BTN = document.getElementById('register');
const NAME_ERR = document.getElementById('name-err');
const SURNAME_ERR = document.getElementById('surname-err');
const DIRECTION_ERR = document.getElementById('direction-err');
const NUM_ERR = document.getElementById('num-err');

if(REGISTER_BTN) {
    REGISTER_BTN.onclick = () => {
        var name = NAME_IN.value.trim();
        var surname = SURNAME_IN.value.trim();
        var direction = DIRECTION_IN.value.trim();
        var numStr = NUM_IN.value.trim(); //TODO Validar que no esté vacío
        var num = NUM_IN.value.trim().match(/\d/) ? parseInt(NUM_IN.value) : undefined;
        NAME_ERR.style.display = name === '' ? 'inline' : 'none';
        SURNAME_ERR.style.display = surname === '' ? 'inline' : 'none';
        DIRECTION_ERR.style.display = direction === '' ? 'inline' : 'none';
        NUM_ERR.style.display = num !== undefined ? 'inline' : 'none';
    }
}