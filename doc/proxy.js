// let obj = {
//     name:"yogesh",
//     no1:"5",
//     no2:3,
//     no3:4,
//     no4:10
// };


// let proxy = new Proxy(obj, {
//     get(target, prop){
//         if(typeof target[prop] === "number" && target[prop] > 5) {
//             return -5;
//         }
        
//         return target[prop];
//     },

//     set(target, prop, value){
//         console.log(prop,value);
//         if (typeof value === "number" && value < 0){
//             console.log("negative number is not allowed");
//             return false;
//         }
//         target[prop]=value;
//         return true;
//     }
    
// });

// proxy.no2 = 20;
// proxy.no3 = -10;

// console.log(proxy.no2);
// console.log(proxy.no3);


// let num = 12345678909652n;
// console.log(typeof(num));.