// const fruite 1='banana'
// const fruite 2='apple'
// const fruits='banana ','apple'
// const fruits=["apple","banana","kiwi","mango","orange"]  
// const arr=["kapil",28,true,null,NaN,Symbol,undefined]
//  console.log(fruits);
//  console.table(fruits)
// console.log(arr);
// console.table(arr)
// console.log(arr.length);
//iterate
// for(let i=0; i< fruits.length;i++){
//     console.log(fruits[i]);

// }
// const arr=[1,2,3,4,5,6,7,8,9]
// for(let i=1;i<arr.length;i++) {

//     console.log(arr[i]*arr[i]);
//     }/

// const arr1=[1,4,9,16,25,36,49,64,81]
// console.log(Math.sqrt(82));

// for(let i=0;i<arr1.length;i++);{
//     console.log(Math.SQRT1_2(arr1)[i]);

// }


//    OTP ......

// const arr1=[1,4,9,16,25,36,49,64,81]
// console.log(Math.floor(Math.random()*900000));

// let password = "12345";

// if (password === "12345") {
//   console.log("Login successful");
// } else {
//   console.log("Wrong password");
// }

// for(let i = 1; i <= 3; i++){
//     let row = "";

//     for(let j = 1; j <= 3; j++){
//         row = row + "* ";
//     }

//     console.log(row);
// }

// for(let i = 1; i <= 3; i++){
//     let row = "";

//     for(let j = 1; j <= i; j++){
//         row = row + "* ";
//     }

//     console.log(row);
// }

// for loop printed
// const arr =["apple","ball","cat","dog",7, true] 
// for (let i=0; i<arr.length; i++) {
//     console.log(arr[i]);
// }

// for loop print in revers condition
// const arr =["apple","ball","cat","dog",7, true] 
// for (let i=arr.length-1; i>=0; i--) {
//     console.log(arr[i]);
// }



// for loop se divide krna 
// const arr=[10,20,30,40,50,60,70,80,90,100]
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]/5);

// }

// const arr=[10,20,30,40,50,60,70,80,90,100]
// for(let i of arr){
//     console.log(i/5);

// }
// const arr=[1,2,3,4,5];
// for(let i in arr){
//     console.log( i);

//  }
//     const num 1= Number (prompt ('enter value 1 :'))
// const num 2= Number (prompt ('enter value 2 :'))
// console.log(num1+num2);



// const a =[1,2,3];
// const b =[1,2,3];
// if (a===b) {
//     console.log('true')
// }else{
//     console.log('false')

// }

// const str ='Bhopal'
// for(let i of str){
//     console.log(i);

// }
// let str ='Bhopal'
// const str1='mp'
// console.log(str.includes('s'))
//  console.log(str.end);

// console.log(str.toUpperCase())
// console.log(str.toLowerCase());



//  const arr=[1,2,3,4,5,6];
//  const arr1 =[7,8,9]
//    const arr2=[...arr,...arr1]  spread oprator


//  console.log(arr2);

// const [x,y,z,...rest]=[1,2,3,4,,5,6]
//     console.log(x)
//     console.log(y);
//     console.log(z);
//     console.log(rest);
//     // console.log(d);

//     const obj={
// addess: betul
//     }
//     const obj1={
//         name: "kapil",

//         age: 23
//     }
//     const obj2={...obj,...obj1}
//     console.log(obj2);

// swaping two number from de struchers

//    let a=10;
//    let b=15;
//     [a,b] = [b,a];
//    console.log(a,b);

// map(), filter(), reduce() method ....

// const ar=[1,2,3,4,5,6]
// const  map = ar. map ((data)=>{return data >2})
//    console.log(map);

// const  fil = ar. filter ((data)=>{return data %3==0})
//    console.log(fil);

//  ar.reduce((x,y)=>{
//     console.log(y);

//  },0)

// const ar=[1,2,3,4,5,6]
// const data =ar.reduce((x,y)=>{
//     return x+=y
// },0)
// console.log(data);
// const wish= ["Anniversary","Birthday","Republic day"]
// wish.reduce((acc,curr)=>{
//     console.log(acc=acc+curr);

// },"Happy")

// const obj1 = {
//     name: "kapil",
//     age: 23,
//     address: {
//         villa: "pawar`s",
//         pincode: 460661
//     }

// }
// const obj = {
//     ...obj1,
//     address: { ...obj1.address }
// }
// obj1.address.pincode = 460661
// console.log("obj1:", obj1);
// console.log("obj :", obj);

const arr = [1,2,3,4,5,6,7,8];

let even = [];
let odd = [];

for(let i = 0; i < arr.length; i++) {

    if(arr[i] % 2 === 0) {
        even.push(arr[i]);
    } else {
        odd.push(arr[i]);
    }

}

console.log("Even Numbers:", even);
console.log("Odd Numbers:", odd);