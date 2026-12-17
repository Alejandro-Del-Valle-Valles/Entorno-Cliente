const EX_FORM = document.exForm;
const RESULT_DIV = document.getElementById('result');

if(EX_FORM.send) {
  EX_FORM.send.onclick = () => {
    RESULT_DIV.innerHTML = '';
    RESULT_DIV.classList.add('error-display');
    var isNameCorrect = checkName();
    var isSurnameCorrect = checkSurname();
    var isDirectionCorrect = checkDirection();
    if(!isNameCorrect) RESULT_DIV.innerHTML += 'El nombre no cumple con los requisitos.<br>';
    if(!isSurnameCorrect) RESULT_DIV.innerHTML += 'El apellido no cumple con los requisitos.<br>';
    if(!isDirectionCorrect)  RESULT_DIV.innerHTML += 'La dirección no cumple con los requisistos.<br>';
    if(isNameCorrect && isSurnameCorrect && isDirectionCorrect) {
        RESULT_DIV.classList.remove('error-display');
        RESULT_DIV.innerHTML = 'Todo correcto';
    }
  }  
}

function checkName() {
    const NAME = EX_FORM.name.value.trim();
    const REGEX = /^[a-zA-ZáéíóúÁÉÍÓÚñÑçÇ ]{2,}$/;
    return REGEX.test(NAME);
}

function checkSurname() {
    const SURNAME = EX_FORM.surname.value.trim();
    const REGEX = /^(?:[a-zA-ZáéíóúÁÉÍÓÚñÑçÇ]{2,}[ \-]?[a-zA-ZáéíóúÁÉÍÓÚñÑçÇ]{2,}){0,}$/;
    return REGEX.test(SURNAME);
}

function checkDirection() {
    const DIRECTION = EX_FORM.direction.value.trim();
    const REGEX = /^[a-zA-ZáéíóúÁÉÍÓÚñÑçÇ\d\-]{2,}$/;
    return REGEX.test(DIRECTION);
}