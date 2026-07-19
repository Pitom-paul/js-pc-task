// const num = [5, 10, 15, 20, 25]
// console.log(num.length);
// console.log(num[0])
// console.log(num[3]);
// console.log(num[num.length - 1]);
// console.log(num.length);
// console.log(num[0]);
// console.log(num[1]);
// console.log(num[2]);
// let sum = 0;
// for(let i = 0; i < num.length; i++){
//     sum = sum + num[i]
  
    
// }
//   console.log(sum);


// --------Amar Shika Lagbei Jemnei Hok----

// let num = [5, 10, 15, 20, 25];
// console.log(num.length);

// console.log(num[0]);
// console.log(num[3]);
// console.log(num[num.length - 1]);
// let count = 0;
// for(let i = 0; i < num.length; i++){
//     if (num[i] % 2 === 0) {
//         count++;
      
        
//     }
    
// }
//   console.log(count);
// for(let i = 0; i < num.length; i++){
//     if (num[i] % 2  !== 0) {
//         count++
//     }
// }
// console.log(count);
// let num = [5, 10, 15, 20, 25];
// for(let i = 0; i < num.length; i++){
//     if (num[i] > 15) {
//         console.log(num[i]);
        
//     }
// }
let num = [10, 21, 30, 45, 50];
let sum = 0;
let evenCount = 0;
let oddCount = 0;
for(let i = 0; i < num.length; i++){
    sum = sum + num[i]
    if (num[i] % 2 === 0) {
        evenCount++
    }
    if (num[i] % 2 !== 0) {
        oddCount++
    }
}
console.log('Total Elements', num.length);
console.log('total sum', sum);
console.log('even', evenCount);
console.log('odd', oddCount);



