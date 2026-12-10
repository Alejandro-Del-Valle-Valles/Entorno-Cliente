const MY_FORM = document.myForm;
const PRODUCT_SELECT = MY_FORM.productSelect;
const AMOUNT_SELECT = MY_FORM.amountSelect;
const SEND_BTN = MY_FORM.send;

if(PRODUCT_SELECT) {
    PRODUCT_SELECT.onchange = () => {
        if(PRODUCT_SELECT.selectedIndex == 0) {
            AMOUNT_SELECT.disabled = true;
            SEND_BTN.disabled = true;
            return;
        }
        AMOUNT_SELECT.disabled = false;
        if(AMOUNT_SELECT.selectedIndex != 0) SEND_BTN.disabled = false;
    }
}

if(AMOUNT_SELECT) {
    AMOUNT_SELECT.onchange = () => {
        SEND_BTN.disabled = AMOUNT_SELECT.selectedIndex == 0;
    }
}
