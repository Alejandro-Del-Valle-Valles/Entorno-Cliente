const SELECT_FORM = document.selectForm;

if(SELECT_FORM.textAddInput) {
    SELECT_FORM.textAddInput.onchange = () => checkTextToAdd();
}

if(SELECT_FORM.addBtn) {
    SELECT_FORM.addBtn.onclick = () => {
        var text = SELECT_FORM.textAddInput.value.trim();
        if(text === '') return;
        var newOption = new Option(text);
        var index = SELECT_FORM.leftSelect.options.length < 1 ? 0 : SELECT_FORM.leftSelect.options.length;
        SELECT_FORM.leftSelect.options[index] = newOption;
        SELECT_FORM.textAddInput.value = '';
        checkTextToAdd();
    }
}

if(SELECT_FORM.copyAllToRigth) {
    SELECT_FORM.copyAllToRigth.onclick = () => {
        SELECT_FORM.rigthSelect.innerHTML = SELECT_FORM.leftSelect.innerHTML;
    }
}

if(SELECT_FORM.copyAllToLeft) {
    SELECT_FORM.copyAllToLeft.onclick = () => {
        SELECT_FORM.leftSelect.innerHTML = SELECT_FORM.rigthSelect.innerHTML;
    }
}

if(SELECT_FORM.deleteLeft) {
    SELECT_FORM.deleteLeft.onclick = () => {
        SELECT_FORM.leftSelect.innerHTML = '';
    }
}

if(SELECT_FORM.deleteRigth) {
    SELECT_FORM.deleteRigth.onclick = () => {
        SELECT_FORM.rigthSelect.innerHTML = '';
    }
}

function checkTextToAdd() {
    var text = SELECT_FORM.textAddInput.value.trim();
    SELECT_FORM.addBtn.disabled = text === '';
}