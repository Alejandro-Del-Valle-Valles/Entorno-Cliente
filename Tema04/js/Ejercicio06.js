const FIRST_COLORS = document.getElementsByName('fcolor');
const SECOND_COLORS = document.getElementsByName('scolor');
const FIRST_SQUARE = document.getElementById('first-square');
const SECOND_SQUARE = document.getElementById('second-square');

if(FIRST_COLORS && FIRST_SQUARE && SECOND_SQUARE) {
    FIRST_COLORS.forEach(radio =>
        radio.addEventListener('change', (event) => {
            var color = event.target.value;
            FIRST_SQUARE.style.backgroundColor = color;
            SECOND_SQUARE.innerHTML += 'Color cambiado a ' + color + '<br>';
        })
    );
}

if(SECOND_COLORS && SECOND_SQUARE) {
    SECOND_COLORS.forEach(radio =>
        radio.addEventListener('change', (event) => {
            var color = event.target.value;
            SECOND_SQUARE.style.backgroundColor = color;
            SECOND_SQUARE.innerHTML += 'Color cambiado a ' + color + '<br>';
            if(color = '#000000') SECOND_SQUARE.style.color = '#ffff';
            else SECOND_SQUARE.style.color = '#000000';
        })
    );
}