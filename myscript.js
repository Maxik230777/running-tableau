import  * as myletters from "./letters.js"; /* импортируем буквы */


const quontity_of_pic_in_line = 20; /* установим количество пикселей в линии */

// 2. создадим функцию для вставки пикселей в линии
function create_lines (line_num) {
    for (let index = 0; index < quontity_of_pic_in_line; index++) {
    
    let picdiv = document.createElement('div') /* // 1. создадим блок - один пиксель для табло https://dan-it.gitlab.io/fe-book/programming_essentials/javascript/ext_modifying-document/ext_modifying-document.html*/
    picdiv.className='pixel'
    // let picdivtxt=String(index+1)+' pic ' + line_num.id
    // picdiv.innerHTML=picdivtxt
    line_num.append(picdiv)
    }
}
    // создадим переменные и поместим в них для удобства блоки (div'ы) с линиями
let line_1 = document.querySelector('#fst_line')
let line_2 = document.querySelector("#snd_line")
let line_3 = document.querySelector("#trd_line")
let line_4 = document.querySelector("#four_line")
let line_5 = document.querySelector("#five_line")
// применим функцию для вставки пикседей в линии
create_lines(line_1)
create_lines(line_2)
create_lines(line_3)
create_lines(line_4)
create_lines(line_5)

// ________________________________________________

// 3.7. теперь надо, чтобы аргументом функции был массив

let My_1_array = document.querySelectorAll('#fst_line div.pixel') /* поместим в массив блоки в 1-й линии */
let My_2_array = document.querySelectorAll('#snd_line div.pixel') /* создадим массив блоков в 2-й линии */
let My_3_array = document.querySelectorAll('#trd_line div.pixel') /* создадим массив блоков в 3-й линии */
let My_4_array = document.querySelectorAll('#four_line div.pixel') /* создадим массив блоков в 4-й линии */
let My_5_array = document.querySelectorAll('#five_line div.pixel') /* создадим массив блоков в 5-й линии */

// __________________________________________________________________________________________
// теперь надо создать массив с буквами, импортируя их из модуля letters

let array_of_arg = [myletters.simbol_1_line, myletters.simbol_2_line, myletters.simbol_3_line, myletters.simbol_4_line, myletters.simbol_5_line ] /* это массив значений закрашивания пикселей */
console.log('массив буквы');
console.log(array_of_arg);

// ___________________________________________________________________________________________
// создаем функцию, которая закрашивает пиксели в соответствии с буквами и осуществляет движение буквы с права на лево

async function delayedLoop(args) {
    
    for (let index = 0; index < quontity_of_pic_in_line+myletters.simbol_1_line.length; index++) { /* фактически index - это номер столбца на табло */
        // console.log('  index=' + index);
        await new Promise(resolve => setTimeout(resolve, 200)); /* эта строка обеспечивает задержку волшебным образом */

        let arr_of_el = new Array(new Array(),new Array(),new Array(),new Array(),new Array()); /* создаем массив пикселей, описывающих букву на табло. Т.е. это пиксели, которые в данной итерации будет занимать движущаяся буква. Каждый вложенный массив - это строка в букве*/

        for (let x = 0; x <= index; x++) {
            // console.log('x=' + x);

            arr_of_el[0][x] = My_1_array[quontity_of_pic_in_line-index-1+x];/* при x=0 - это 1-й пиксель в первой линии, при x=1 - это 2-й, 3-й, 4-й ... это предыдущий пиксель, который будет возвращаться к цвету фона */
                        
            arr_of_el[1][x] = My_2_array[quontity_of_pic_in_line-index-1+x];
                        
            arr_of_el[2][x] = My_3_array[quontity_of_pic_in_line-index-1+x];
                        
            arr_of_el[3][x] = My_4_array[quontity_of_pic_in_line-index-1+x];
                        
            arr_of_el[4][x] = My_5_array[quontity_of_pic_in_line-index-1+x];/* 1-й пиксель в пятой линии 2-й, 3-й, 4-й ... это предыдущий пиксель, который будет возвращаться к цвету фона */
        }
        // console.log('массив пикселей');
        // console.log(arr_of_el);


        // теперь перебираем массив пикселей под букву и закрашиваем нужные пиксели в нем. Если пиксели вылезают за границу табло (j>index), то к ним нельзя обращаться
        
        for (let i = 0; i < arr_of_el.length; i++) {
            for (let j = 0; j < arr_of_el[i].length; j++) {
            // for (let j = 0; j < 5; j++) {
                // console.log(`index= ${index} i= ${i} j= ${j}`);

                if (index<quontity_of_pic_in_line) { /* если левый символ не вылезает за границы табло */
                    if (j<=index) { /* если текущаий столбец находится в границах табло справа*/
                        arr_of_el[i][j].style.backgroundColor=args[i][j]

                    }
                }
                else { /* если левый символ вылезает за границы табло, то нужны только j, которые остаются в границах табло. Т.е. 10-1, 11-2, 12-3*/
                    if (j>(index-quontity_of_pic_in_line)) { /* если текущаий столбец находится в границах табло слева*/
                    
                         arr_of_el[i][j].style.backgroundColor=args[i][j]
                    }  
                }
            }
        }
    }
}  
    delayedLoop(array_of_arg); /* запускаем функцию на исполнение */


// изучить отладку?



//  шрифт https://fonts-online.ru/fonts/home-video
//        https://fonts-online.ru/fonts/matrix-dots-demo


