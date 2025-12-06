export const bg = getComputedStyle(document.documentElement).getPropertyValue('--pixel_color'); /* переменная, которая принимает цвет, заданный в переменных CSS */

// но букыв будет много, поэтому создадим пары ключ-значение - объекты для букв
// вначале создадим класс букв
class letter {
    constructor(one, two, three, four, five) {
        this.one = one
        this.two = two
        this.three = three
        this.four = four
        this.five = five
    }
}

// теперь на основании класса создадим объекты - буквы

const letter_A = new letter([bg,'yellow', 'yellow', bg, bg], ['yellow',bg, bg, 'yellow',bg], ['yellow','yellow', 'yellow', 'yellow',bg], ['yellow',bg, bg, 'yellow',bg], ['yellow',bg, bg, 'yellow',bg])
const letter_N = new letter(['yellow',bg, bg, 'yellow', bg], ['yellow',bg, bg, 'yellow', bg], ['yellow','yellow','yellow','yellow', bg], ['yellow',bg, bg, 'yellow', bg], ['yellow',bg, bg, 'yellow', bg])
const letter_P = new letter(['yellow','yellow', 'yellow', 'yellow', bg], ['yellow',bg, bg, 'yellow',bg], ['yellow',bg, bg, 'yellow',bg], ['yellow',bg, bg, 'yellow',bg], ['yellow',bg, bg, 'yellow',bg])
const letter_R = new letter(['yellow','yellow', 'yellow',bg, bg], ['yellow',bg, bg, 'yellow',bg], ['yellow',bg, bg, 'yellow',bg], ['yellow','yellow','yellow',bg,bg], ['yellow',bg, bg, bg,bg])
const letter_S = new letter([bg,'yellow', 'yellow', 'yellow', bg], ['yellow',bg, bg, bg, bg], ['yellow',bg, bg, bg, bg], ['yellow',bg, bg, bg, bg], [bg,'yellow', 'yellow', 'yellow', bg])
const letter_T = new letter(['yellow','yellow', 'yellow', 'yellow', bg], [bg,'yellow', 'yellow',bg,bg], [bg,'yellow', 'yellow',bg,bg], [bg,'yellow', 'yellow',bg,bg], [bg,'yellow', 'yellow',bg,bg])
const letter_YA = new letter([bg, bg,'yellow','yellow',bg], [bg,'yellow', bg,'yellow',bg], [bg, bg,'yellow','yellow',bg], [bg,'yellow', bg,'yellow',bg],[bg,'yellow', bg,'yellow',bg])

// создадим переменные, в которые будут помещаться массивы цветов для линий букв 
let sim1=[];
let sim2=[];
let sim3=[];
let sim4=[];
let sim5=[];

// создаем переменную, в которую принимаем из локального хранилища  введенное значение
let outstore = window.localStorage.getItem('ввод_пользователя')
console.log('в хранилище сохранено: ' + outstore);

    // разобьем введенное значение на массив символов
let userarray = outstore.split('')

// организуем перебор символов и сложение (добавление) их пикселей в переменные sim1-sim5
// зададим для этого функцию, которая будет принимать объекты буквы и разбирать их на пиксели для каждого ряда

function mypush(letter){
    for (let l = 0; l < letter.one.length; l++) {
        const el = letter.one[l];
        sim1.push(el); /* набор пикселей для 1 ряда симвl */
    }
    for (let l = 0; l < letter.two.length; l++) {
        const el = letter.two[l];
        sim2.push(el); /* набор пикселей для 2 ряда симвl */
    }
    for (let l = 0; l < letter.three.length; l++) {
        const el = letter.three[l];
        sim3.push(el); /* набор пикселей для 2 ряда симвl */
    }
    for (let l = 0; l < letter.four.length; l++) {
        const el = letter.four[l];
        sim4.push(el); /* набор пикселей для 2 ряда симвl */
    }
    for (let l = 0; l < letter.five.length; l++) {
        const el = letter.five[l];
        sim5.push(el); /* набор пикселей для 2 ряда симвl */
    }
            
} 

userarray.forEach(element => {
    console.log('элемент = ' + element);
    switch (element) {
        case 'Н':
            mypush(letter_N);
            break;
        case 'Я':
            mypush(letter_YA);
            break;
        case 'А':
            mypush(letter_A);
            break;
        case 'П':
            mypush(letter_P);
            break;
        case 'Р':
            mypush(letter_R);
            break;
        case 'С':
            mypush(letter_S);
            break;
        case 'Т':
            mypush(letter_T);
            break;
        default:
            break;
    }
})


// и передадим наборы значений для пикселей по каждой линии буквы в константы
export const simbol_1_line = sim1;
export const simbol_2_line = sim2;
export const simbol_3_line = sim3;
export const simbol_4_line = sim4;
export const simbol_5_line = sim5;
// console.log('simbol_1_line = ' + simbol_1_line);

// теперь либо нуачиться прогонять последовательность букв, либо преобразовывать буквы в одну длинную букву и прогонять ее одну.