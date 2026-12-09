const OPTIONS = document.getElementsByName('options[]');
const CHECK_ALL_BTN = document.optionsForm.checkAllBtn;
const UNCHECK_ALL_BTN = document.optionsForm.uncheckAllBtn;
const SHOW_BTN = document.optionsForm.showBtn;
const RESULT_DIV = document.getElementById('result');

if(CHECK_ALL_BTN) {
    CHECK_ALL_BTN.onclick = () => {
        OPTIONS.forEach(op => {
            op.checked = true;
        })
    }
}

if(UNCHECK_ALL_BTN) {
    UNCHECK_ALL_BTN.onclick = () => {
        OPTIONS.forEach(op => {
            op.checked = false;
        })
    }
}

if(SHOW_BTN && RESULT_DIV) {
    SHOW_BTN.onclick = () => {
        RESULT_DIV.innerHTML = '';
        getCheckeds().forEach(op => {
            RESULT_DIV.innerHTML += op + ' ';
        });
    }
}

function getCheckeds() {
    var optionsChecked = [];
    OPTIONS.forEach(op => {
        if(op.checked) optionsChecked.push(op.value);
    })
    return optionsChecked;
}