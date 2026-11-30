const USER_IN = document.getElementById('user');
const PWD_IN = document.getElementById('pwd');
const SHOW_BTN = document.getElementById('show');
const VALIDATE_BTN = document.getElementById('validate');
const FORM = document.getElementById('form');
const RESULT_DIV = document.getElementById('result');

const CORRECT_CREDENTIALS = 'user';

VALIDATE_BTN.disabled = true;

if(FORM) {
    FORM.addEventListener('submit', () => {
        var user = USER_IN.value.trim();
        var pwd = PWD_IN.value.trim();
        if(user === CORRECT_CREDENTIALS && pwd === CORRECT_CREDENTIALS) alert('Las credenciales son correctas');
        else alert('Las credenciales no son correctas');
    });
}

if(USER_IN && PWD_IN) {
    USER_IN.addEventListener('change', checkCredentialsFilled);
    PWD_IN.addEventListener('change', checkCredentialsFilled);
}

if(SHOW_BTN) {
    SHOW_BTN.addEventListener('click', () => {
        var userStart = USER_IN.selectionStart;
        var userEnd = USER_IN.selectionEnd;
        if(userStart !== userEnd) {
            var selectedText = USER_IN.value.substring(userStart, userEnd).trim();
            RESULT_DIV.innerHTML = selectedText + '<br>';
            RESULT_DIV.innerHTML += 'Índice de inicio de la selección ' + userStart + '<br>';
            RESULT_DIV.innerHTML += 'Índice de fin de la selección ' + userEnd + '<br>';
        }
    });
}

function checkCredentialsFilled() {
    var user = USER_IN.value.trim();
    var pwd = PWD_IN.value.trim();
    if(user.length > 0 && pwd.length > 0) VALIDATE_BTN.disabled = false;
    else VALIDATE_BTN.disabled = true;
}