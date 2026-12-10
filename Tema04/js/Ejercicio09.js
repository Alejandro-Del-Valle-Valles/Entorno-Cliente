const MUSIC_FORM = document.musicForm;
const STYLE_SELECT = MUSIC_FORM.styleSelect;
const TYPE_SELECT = MUSIC_FORM.typeSelect;
const SEND_BTN = MUSIC_FORM.send;

if(STYLE_SELECT) {
    STYLE_SELECT.onchange = () => {
        var selectedIndex = STYLE_SELECT.selectedIndex;
        TYPE_SELECT.disabled = selectedIndex == 0;
        SEND_BTN.disabled = selectedIndex == 0;
        switch(selectedIndex) {
            case 0:
                noMusicOptions();
                break;
            case 1:
                popularMusicOptions();
                break;
            case 2:
                clasicMusicOptions();
                break;
        }
    }
}

function noMusicOptions() {
    clearTypeOptions();
    TYPE_SELECT.options[0] = new Option('Esperando selección...', '');
}

function popularMusicOptions() {
    const options = {
        'Rock de los 90': 'rock-90',
        'Rock de los 80': 'rock-80'
    };
    clearTypeOptions()
    addTypeOptions(options);
}

function clasicMusicOptions() {
    const options = {
        'Barroco': 'barroco',
        'Siglo XX': 'sxx',
        'Romanticismo': 'romanticismo'
    };
    clearTypeOptions();
    addTypeOptions(options);
}

function clearTypeOptions() {
    for(var i = 0; TYPE_SELECT.length > i; i++) {
        TYPE_SELECT.options[i] = null;
    }
}

function addTypeOptions(options) {
    var i = 0;
    for(const [k, v] of Object.entries(options)) {
        var option = new Option(k, v);
        TYPE_SELECT.options[i] = option;
        i++;
    }
}