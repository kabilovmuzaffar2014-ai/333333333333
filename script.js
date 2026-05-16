// function showMessage(){
//     console.log('hammaga salom')
// }
// showMessage ()
// showMessage ()
// showMessage ()



// let user = 'muzaffar'
// function showMessage(){
//     let message = 'salom ' + user
//     console.log(message)
// }
// showMessage ()



// function showMessage(from,text){
//     console.log(from  + ':' + text)
// }
// showMessage('Aziz' , 'salom')



// function sum(a, b){
//     return a + b
// }
// let result = sum(1,2)
// console.log(result)


// let width = prompt ('ismingizni kiriting')
// let height = prompt('boyingizni kiriting')



// let green = function(name){
//     return 'salom' + name
// }
// alert(green('Azim'))

// let sum = (a, b) =>{
//     return a + b ;
// }




  function square(num){
    return num * num;
 }
 let  bir = " number 1 ";
 alert(bir)
 let item = prompt('son kiriting:');

 let box = square(Number(item));
 alert( 'sonning kvadrati: ' + item + ' teng ' + box)




 function summa(a ,b ){
    return a + b    
 } 
 let ikki = 'number 2'
 alert(ikki)
let son = prompt('Son kiriting');
let son2 = prompt('Son kiriting');

let obsh =  summa((Number(son)), Number(son2))
alert('Natija:' +  obsh)


let uch = 'number 3'
alert(uch)
let age = prompt('yoshingizni kiriting')

if (age<=18) {
    alert('juda yosh')
}else if (age>=18) {
    let item = confirm('siz voyaga yetgansiz')
    alert(item)
}