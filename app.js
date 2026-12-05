
// Функция для получения случайного числа
function getRandom(min, max) {

    let random = Math.floor(Math.random() * (max - min + 1)) + min;

    return random;

}

function shuffle(array) {

    let newArray = [];

    while (array.length > 0) {

        let randomIndex = getRandom(0, array.length - 1);

        let element = array.splice(randomIndex, 1);

        newArray.push(element[0]);

    }

    return newArray;

}

let numbers = [1, 2, 3, 4, 5, 6, 7];

console.log("Числа:");
console.log(shuffle(numbers));

let cards = ["туз", "король", "дама", "валет", "10", "9", "8"];

console.log("Карты:");
console.log(shuffle(cards));
