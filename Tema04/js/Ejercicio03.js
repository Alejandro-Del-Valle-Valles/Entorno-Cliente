const NAME_IN = document.getElementById('name');
const SUNRAME_IN = document.getElementById('surname');
const DIRECTION_IN = document.getElementById('direction');
const ACCEPT_BTN = document.getElementById('accept');

if(NAME_IN) {
    NAME_IN.onchange = () => {
        var text = NAME_IN.value.trim();
        SUNRAME_IN.disabled = text === '';
        if(text === '') {
            DIRECTION_IN.disabled = true;
            ACCEPT_BTN.disabled = true;
        }
    }
}

if(SUNRAME_IN) {
    SUNRAME_IN.onchange = () => {
        var text = SUNRAME_IN.value.trim();
        DIRECTION_IN.disabled = text === '';
        if(text === '') {
            ACCEPT_BTN.disabled = true;
        }
    }
}

if(DIRECTION_IN) {
    DIRECTION_IN.onchange = () => {
        var text = DIRECTION_IN.value.trim();
        ACCEPT_BTN.disabled = text === '';
    }
}

if(ACCEPT_BTN) {
    ACCEPT_BTN.onclick = () => {
        alert('Datos correctos');
    }
}