const YES_RB = document.getElementById('yes-rb');
const NO_RB = document.getElementById('no-rb');
const TOPICS_CB = document.querySelectorAll('input[name="topics"]');

function updateCheckboxes() {
    const yesIsChecked = YES_RB.checked;
    TOPICS_CB.forEach(cb => {
        cb.disabled = !yesIsChecked; 
        if (!yesIsChecked) {
            cb.checked = false;  
        }
    });
}

if(YES_RB && NO_RB) {
    console.log('Empiezo');
    YES_RB.addEventListener('change', updateCheckboxes);
    NO_RB.addEventListener('change', updateCheckboxes);

    updateCheckboxes();
}