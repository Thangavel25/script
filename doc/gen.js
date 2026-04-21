// function* gena(){
//     let i = 1;
//     while(i < 3){
//         yield i++;
//     }
// }

// let area = gena();
// console.log(area.next());
// console.log(area.next());
// console.log(area.next());


// // async generator



// async function* numbers(){
//     yield 1;
//     yield 2;
//     yield 3;
// }

// async function run(){
//     for await(let num of numbers()){
//         console.log(num);
//     }
// }

// run();


// // async function* delayedNumbers() {
// //   for (let i = 1; i <= 3; i++) {
// //     await new Promise(resolve => setTimeout(resolve, 1000));
// //     yield i;
// //   }
// // }

// // async function run() {
// //   for await (let num of delayedNumbers()) {
// //     console.log(num);
// //   }
// // }

// // run();.