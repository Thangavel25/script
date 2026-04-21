// class person {
//     constructor(name){
//         this.name=name;
//     }

//     sayhi(){
//         console.log("hi " + this.name);
//     }
// }

// let user = new person("yogesh");

// user.sayhi();


// let person = class {
//     constructor(name,mark){
//         this.name = name;
//         this.mark = mark;
//     }

//     show(){
//         console.log(this.name);
//     }

//     average(){
//         let sum = this.mark.reduce((a,b)=>a+b,0);
//         return sum / this.mark.length;
//     }
// }

// let s = new person("yogesh",[90,80,70]);



// console.log(s.average());


// class animal{
//     constructor(name){
//         this.name=name;
//     }

//     eat(){
//         console.log(this.name + " is eating");
//     }
// }

// class dog extends animal{

//     bark(){
//         console.log(this.name + " is barking");
//     }


// }

// let user = new dog("tommy");

// user.eat();
// user.bark();


// class hacker{
//     #password;

//     constructor(name, password){
//         this.name = name;
//         this.#password = password;
//     }

//     checkpassword(pwd){
//         return this.#password === pwd;
//     }
// }

// let hacked = new hacker("yogesh","1234");

// console.log(hacked.checkpassword("1234"));


// class User {
//   #secret(){
//     console.log("Hidden method");
//   }

//   callSecret(){
//     this.#secret();
//   }
// }

// let ud = new User();

// ud.callSecret();


// class User {
//   constructor(name){
//     this._name = name;
//   }
 

 
// }

// let u = new User("Ravi");

// console.log(u._name); .
  