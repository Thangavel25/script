// let promise = new Promise((resolve, reject) => {
//   let success = true;

//   if (success) {
//     resolve("Task completed");
//   } else {
//     reject("Task failed");
//   }
// });

// promise.then(result => {
//     console.log(result);
// }).catch(error => {
//     console.log(error);
// });



// function fetchdata(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve("data fetched");
//         },2000);
//     });
// }

// fetchdata().then(data => {
//     console.log(data);
// }).catch(error => {
//     console.log(error);
// });



// function login(user){
//     return new Promise((resolve,reject)=>{
//         if(user === "admin"){
//             resolve("login success");
//         }else{
//             reject("invaliod user");
//         }
//     });
// }

// login("admin").then(data => {
//     console.log(data);
// }).catch(error => {
//     console.log(error);
// });


// Promise.resolve(5)
// .then(num => {
//     return num * 2;
// })
// .then(data => {
//     console.log(data);
// });

// function step(){
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             resolve(10)
//         }, 2000);
//     })
// }

// step().then(result => {
//     console.log("result 1:",result);
//     return result * 2;
// })
// .then(result => {
//     console.log("result 2:", result);
//     return result + 5;
// })
// .then(result => {
//     console.log("final:", result);
// })


// function delay(ms){
//   return new Promise(resolve => {
//     setTimeout(() => resolve(ms), ms);
//   });
// }

// delay(1000)
//   .then(time => {
//     console.log("Waited", time);
//     return delay(2000);
//   })
//   .then(time => {
//     console.log("Waited", time);
//   });

// Promise.resolve(10)
//   .then(num => {
//     throw new Error("Something failed");
//   })
//   .catch(err => {
//     console.log(err.message);
//   });

// console.log("Start");

// Promise.resolve().then(() => {
//   console.log("Microtask");
// });

// console.log("End");

// console.log("Start");

// setTimeout(() => {
//   console.log("Macrotask");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("Microtask");
// });

// console.log("End");

// function gatherdata(){
//     return new Promise(resolve => {
//         setTimeout(() => 
//             resolve(10), 2000);
//     });
// }

// async function together(){
//     let data =await gatherdata();
//     console.log(data);
// }

// together();

// function getNumber(num){
//     return new Promise(resolve => {
//         setTimeout(() => 
//             resolve(num), 1000);
//     });
// }

// async function calculate(){
//     let a =await getNumber(10);
//     let b =await getNumber(20);
//     let c =await getNumber(30);
//     console.log(a + b + c);
// }

// calculate();

// function syncTask() {
//   console.log("Doing sync work");
// }

// console.log("Before");
// syncTask();
// console.log("After");.