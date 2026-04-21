// //show array length

// let aarr = [1,2,3,4,5,6,7,8,9,10];
// for(let i=0; i < aarr.length; i++) {
//     console.log(aarr[i]);
// }

// console.log("even numbers");
// //even numbers
// let nrarr = [1,2,3,4,5,6,7,8,9,10];

// for(let i=0; i < nrarr.length; i++) {
//     if(nrarr[i] % 2 === 0){
//       console.log(nrarr[i]);
//     }
// }

// console.log("add numbers");
// //add numbers
// let yuarr = [1,2,3,4,5,6,7,8,9,10];

// for(let i=0; i < yuarr.length; i++) {
//     if(yuarr[i] % 2 === 1){
//       console.log(yuarr[i]);
//     }
// }


// //find dupilcate
// console.log("find dupilcate");
// let arr = [1,2,3,4,5,6,7,8,9,10,5,2,4,1];

// for (let i=0; i<arr.length; i++){
//     for(let j = i + 1; j < arr.length; j++){
//         if(arr[i] === arr[j] ){
//             console.log(arr[i]);
//         }
//     }
// }

// console.log("find partition");
// // find partition
// let trarr = [1,2,3,4,5,6,7,8,9,10];

// let size = 2;
// let result = [];

// for(let i =0; i < trarr.length; i += size){
//     result.push(trarr.slice(i, i + size));
// } 

// console.log(result);


// console.log("merge partition");
// //merge partition
// let myarr = [ [ 1, 2 ], [ 3, 4 ], [ 5, 6 ], [ 7, 8 ], [ 9, 10 ] ];
// let merge = [];

// for(let i = 0; i < myarr.length; i++){
//     merge = merge.concat(myarr[i]);
// }
// console.log(merge);






// let user={
//     name:"yogesh",
//     age:23
// };

// console.log(user);

// function muser(name,age){
//     return{
//         name:"yogesh",
//         age:23
//     };
// }

// let user = muser("yogesh",23);
// console.log(user);




// let set = [1,2,3,4,5,6,7,8,7,6,5,4];

// let user = [...new Set(set)];

// console.log(user);

// let arrr = [1,2,3,4,5,6,7];

// let farr = arrr.flatMap((X) => X*2);

// console.log(farr);


// let arr = [1,2,3,4,5,6,7,8,9,10];

// function partition(arr){
//     if(arr.length <= 2){
//             return [arr];
//     } 

//     let mid = Math.floor(arr.length / 2);
     
//     let left = arr.slice(0,mid);
//     let right = arr.slice(mid);

//     console.log([left,right])

//     return [...partition(left) ,...partition(right)];

// }

// console.log(partition(arr));


// let age = 18;
// let result = age >= 18 ? "adult" : "minor" ;
// console.log (result);

// let age = prompt("how old are you",100);

// alert(`you are ${age} years old`);

// let user = confirm(" are you the boss");
// alert(user);

// let a = 1;
// while(a<10){
//     console.log(a);
//     a++;
// }


// const summ = function(a,b){
//     return(a+b);
// };

// console.log(summ(5,6));

// const square = x => x * x;
// console.log(square(2));


// function user(){
//     let count=0;

//     return function(){
//         count++;
//         console.log(count);

//     }
// }

// let counter = user();

// counter();


// function add(a, b){
//   return a + b;
  
// }

// let result = add(5, "10");
// console.log(result);


//polyfills for map and filter

// const arr =[1,4,5,2,10];
// console.log(arr.map(item => item * 2));
// console.log(arr.filter(item => item !== 2));


// if(!Array.prototype.mymap) {
//     Array.prototype.mymap = function(fn){
//         const result = [];
//         for(let i = 0; i< this.length; i++) {
//                 const val = fn(this[i]);
//                 result.push(val);
//         }
//         return result;
//     }
// }


// console.log(arr.mymap(item => item * 2))


// if(!Array.prototype.myfilter) {
//     Array.prototype.myfilter = function(fn){
//         const result = [];
//         for(let i = 0; i< this.length; i++) {
//                 const val = fn(this[i]);
//                 if(val){
//                     result.push(this[i]);
//                 }
                
//         }
//         return result;
//     }
// }


// console.log(arr.myfilter(item => item !== 2))


// let user = {
//     name:"yogesh",
//     age:23,
//     isemployee:true,
//     greet:function(){
//         console.log("hello " + this.name);
//     }
// };
// delete user.isemployee;
// user.greet();


// let user = {
//   name: " yogesh",
//   age:23,
//   mark:[100,100],
//   average(){
//     let sum = this.mark.reduce((a,b)=>a+b,0);
//     return sum / this.mark.length;
//   }
// }
// console.log(user.average());

// let a = 5;
// let b= a;

// b=6;

// console.log(a);
// console.log(b);

// let user1 = {
//   name:"yogesh",
//   age:23
// };

// let admin1 = {...user1};

// admin1.name="thangavel";

// console.log(user1.name);
// console.log(admin1.name);

// let user = {
//   name:"yogesh",
//   age:23,
//   adress:{
//     city:"madurai"
//   }
// };

// let admin = JSON.parse(JSON.stringify(user));

// admin.adress.city="chennai";

// console.log(user.adress.city);
// console.log(admin.adress.city);



// let user = {};

// console.log(user?.address?.city); 


// let user = {name:"yogesh",age:23};

// function useractive(user){
//   let status = Symbol("status");
//   user[status] = "active";
// }
// useractive(user)



// function userinactive(user){
//   let status = Symbol("status");
//   user[status] = "inactive";
//   }
// userinactive(user)
// console.log(user);

// let user1 = Symbol.for("key");     
// let user2 = Symbol.for("key");
// console.log(user1===user2);
// console.log(Symbol.keyFor(user1));
     



// let users = {
//   [Symbol.toPrimitive](hint){
//     return hint === "number"? 10 : "hello";
//   }
// };

// console.log(users + 5);
// console.log(+users);

// let obj = {
//   valueOf() {
//     return 20;
//   }
// };

// console.log(obj + 5);


// let obj1 = {
//   toString(){
//     return "Js"
//   }
// };

// console.log(obj1 + " Is Easy To Learn");

// let arr = [1,2,3];

// for(let value of arr){
//   console.log(value);
// }

// let str = "hii";

// for(let value of str){
//   console.log(value);
// }

// iterables 
//for of

// let nums = [1,2,3,4,5];      // array,string,map,set

// for(let item of nums){
//       console.log(item);
// }

// //iterator

// myiterator = {
//   current : 1,
//   last : 5,
//   next(){
//       if(this.current <= this.last){
//     return {value: this.current++,done:false}
//       }
//     else{
//         return {value:undefined,done:true}
//     }
//   }
// }


// console.log(myiterator.next()); 
// console.log(myiterator.next()); 
// console.log(myiterator.next());  
// console.log(myiterator.next()); 
// console.log(myiterator.next()); 
// console.log(myiterator.next()); 



//let mymap = new Map();

//let myobj = {key:"special"}
//mymap.set("name", "Ravi")
//mymap.set("age",23);

//console.log(mymap.get("name"));
//console.log(myobj,"special element")

//console.log(mymap.size);

// mymap.forEach((value,key)=>console.log(key,value));


// let mymap = new Map();

// let obj = { key: "Ravi" };

// mymap.set(obj, "data");

// console.log(mymap.get(obj)); // "data"


// const numbers = [21,56,69,87,86];

// let alover = numbers.every(myfunction);

// function myfunction(value){
//   return value > 18;
// }

// console.log(alover);

// let weakmap = new WeakMap();

// let obj = {name : "yogesh"};

// weakmap.set(obj,"thanagvel");

// console.log(weakmap.get(obj));

// let weakset = new WeakSet();

// let objset = {name : "yogesh"};

// weakset.add(objset);

// console.log(weakset.has(objset));


//object to array keys
// const account = {
//   name:"yogesh",
//   age:23
// }

// const arr = Object.keys(account);
// console.log(arr);

// //object to array values

// const account1 = {
//   name:"yogesh",
//   age:23
// }

// const arr1 = Object.values(account1);
// console.log(arr1);

// //object to array entries

// const account2 = {
//   name:"yogesh",
//   age:23
// }

// const arr2 = Object.entries(account2);
// console.log(arr2);

//object to array for in

// const account3 = {
//   name:"yogesh",
//   age:23
// }

// const arr3 = [];

// for(let key in account3){
//   arr3.push(key,account3[key])
// }
// console.log(arr3);

// const aray = [1,2,3,4,5];

// const [one,two,three,...restvalues] = aray;

// console.log(one,two,three,restvalues);


// const ojj = {
//   name:"togi",
//   age:23,
//   email:"togi@gmail.com"
// };


// const{name,age,email:emi} = ojj;

//console.log(name,age,emi);

// let now = new Date();
// console.log(now.toString());


// const jsonString = '{"name":"yogesh", "age":"23"}'
// console.log(jsonString);

// const jsonObject = JSON.parse(jsonString)
// console.log(jsonObject);

// const jsonstringback = JSON.stringify(jsonObject)
// console.log(jsonstringback)

// let user = {
//   name: "yogi",
//   age: 23,

//   toJSON(){
//   return{
//     username:this.name
//   }
// }

// }


// //let json = JSON.stringify(user);
// console.log(user);

// recursion 
//base case
//update statement
//rescurive call xdone


// function factorial(n){

//   if( n === 0){  //base case

//     return 1;

//   }

//   return n*factorial(n-1); //update statement(n-1)

// }

// console.log(factorial(5)); //rescurive call xdone


// function one(){

//     console.log("hello");

// }

// function two(){

//   one();

//   console.log("world");
  
// }

//  two();

// function sayHi(){
//   console.log("Hi");
// }

// console.log(typeof sayHi); // "function"


// setTimeout(() => {
//   console.log("hello");
// }, 2000);


// function greet(name){
//   console.log(name);
// }

// setTimeout(greet,3000,"yogesh");

// let id = setInterval(() => {
//   console.log("helo");
// },4000);
  
// clearInterval(id);



// let count = 1;

// let id = setInterval(() => {
//   console.log(count);
//   count++;

//   if(count > 5){
//    clearInterval(id);
//   }
// },2000);

// let obj = {
//   name:"yogesh",
//   age:23,
//   email:"tha@gamil.com"
// };

// let {name,...others} = obj

// console.log({name});
// console.log(others);


// let user = {
//   firstname :"yogeh",
//   lastname :"waran",

//   get fullname(){
//     return this.firstname + " " + this.lastname;
//   }
// };

// console.log(user.fullname);

// let user1 = {
//   name:"",

//   set fullname1(value){
//       this.name = value;
//   }

// };
// user1.fullname1 = "yogi";
// console.log(user1.name);


// let user2 = {
//   firstname1:"",
//   lastname1:"",

//   get fullname2(){
//     return this.firstname1 + " " + this.lastname1;
//   },

//   set fullname2(value){
//       let parts = value.split(" ");
//       this.firstname1 = parts[0];
//       this.lastname1 = parts[1];
//   }
// };

// user2.fullname2 = "yogesh waran";

// console.log(user2.firstname1);
// console.log(user2.lastname1);




//prototype inheritence



// let dogs = {
//   barks:true
// };
// let animal={
//   eats:true
// };

// animal.__proto__= dogs;
// console.log(animal.barks);

// let proin = {
//   name:"yogesh",
//   age:23,

//   detail() {
//   console.log(this.name) ;
// },
// }

// console.log(proin);

// let anima = {eats:true};

// let dog = Object.create(anima);

// dog.barks=true;

// console.log(dog.eats);


// let animal1 = {
//   name:"animal",
//   sayhai(){
//     console.log (this.name);
//   }
// };


// let dog1 = Object.create(animal1);

// this.name="dog";

// dog1.sayhai();




//F.prototype

// function person(name){
//     this.name = name;
// }

// person.prototype.sayhi = function(){
//     console.log("hi " + this.name);
// };

// let user = new person("yogesh");
// user.sayhi();.






