// function createCounter() {
//     let count =0;
//     function Inner (){
//         count++;
//         console.log(count);


//     }
//      return Inner();

// }
// let CounterA = createCounter();
// CounterA();
// CounterA();
// CounterA();
// let CounterB = createCounter();
// CounterB();
// CounterB();
// let CounterC = createCounter();
// CounterC();

// function createCounter() {
//   let count = 0;
//   function inner() {    
//     count++;
//     console.log(count);
//   }
//   return inner;
// }
//   let counterA = createCounter();
//   counterA();
//   counterA();
//   counterA();

//   let counterB = createCounter(2);
//   counterB();
//   counterB();
//   let counterC = createCounter();
//   counterC();

// // variable shadowing 
// let city ="Bhopal"
// function greet (){
//   let city="indore"

// }
// greet ()
// console.log(city);


// num1 = [23, 57,68, 26, 54];
// let nums5 = num1.filter(function(num1) {
//     return num1 % 2 === 0;
// });
// let sum1 = nums5.reduce(function(accumulator, currentValue) {
//     let sum = 50;
//     sum += accumulator + currentValue;

//     return sum;
// }, 0);
// console.log( sum1);


const studnts = [
  { id: 1, name: "reshabh", marks: 75, age: 22, city: "bhopal" },
  { id: 2, name: "rahul", marks: 85, age: 23, city: "indore" },
  { id: 3, name: "rohit", marks: 65, age: 24, city: "bhopal" },
  { id: 4, name: "ramesh", marks: 95, age: 25, city: "indore" },
  { id: 5, name: "raj", marks: 55, age: 26, city: "bhopal" },
  { id: 6, name: "ram", marks: 45, age: 27, city: "indore" },
];

studnts.forEach((val) => {
  console.log(val.id);
})
//1 * studenet ka name aaye bs
let newarray = studnts.map((val) => {
  return val.name;
});
console.log(newarray);
// 2* students with marks > 80 ka name btao
studnts.filter((val) => {
  return val.marks > 80;

}).map((val) => {
  return val.name;
})
console.log(newarray);

// 3*sabhi student ke amrks mein 5 grrace marks add kardo
let newarray1 = studnts.map((val) => {
  val.marks += 5;
  return val;
});
console.log(newarray1);

// 4* sabhi student ke marks ka total nikalo
let totalmarks = studnts.reduce((acc, val) => {
  acc += val.marks;
  return acc;
}, 0);
console.log(totalmarks);

// 5 avarge marks calcultae karo
let avrgmarks = totalmarks / studnts.length;
console.log(avrgmarks);

// 6 * highest marks wala student nikalo
let highestmarks = studnts.reduce((acc, val) => {
  if (val.marks > acc.marks) {
    acc = val;
  }
  return acc;
});
console.log(highestmarks);

// 7* lowest marks wala student nikalo
let lowestmarks = studnts.reduce((acc, val) => {
  if (val.marks < acc.marks) {
    acc = val;
  }
  return acc;
});
console.log(lowestmarks);


//8* bhopal city ke student ka name nikalo
let bhopalstudents = studnts.filter((val) => {
  return val.city === "bhopal";
}).map((val) => {
  return val.name;
});
console.log(bhopalstudents);
//9.pass students (marks>=70)ke names uppercase main return kro.
let passstudents = studnts.filter((val)=>{
                return val.marks >= 70;
            }).map((val)=>{     

                return val.name;    

            });
            console.log(passstudents);

            // 10. highest marks wale student ko nikalo
            