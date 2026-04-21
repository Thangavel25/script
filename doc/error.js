
// try{
//     const ans = greet(5,0);
//     if(ans === Infinity){
//         throw new Error("divided by zero error");
//     }
//     console.log(ans);
// } catch(error){
//    if(error.name === "Error") {
//     console.log("from divided by zero error");
//    }else if(error.name === "notvalidnumber"){
//     console.log("not a valid number")
//    }
// }finally{
//     console.log("always run");
// }

// function greet(unit1,unit2){
//     if(isNaN(unit1) || isNaN(unit2)){
//         let error = new Error("not a valid number");
//         error.name = "notvalidnumber";
//         throw error;
//     }
//     return unit1/unit2;
// }


// class myerror extends Error{
//   constructor(message){
//   super(message);
//   this.name = " myerror";
//   }
// }
// try{

//    function divide(a,b){
//   if(b === 0){
//     throw new myerror("cannot divide by zero");
//   }

//   return a/b;
// }

//   let result = divide(10,4);
//   console.log("Result:", result);

// }catch(error){
//   console.log(error.name);
//   console.log(error.message);
//   console.log(error);
  
// }.

 
