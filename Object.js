// const arr =[1,2,3,4,5];
// const obj={
//     name:"kapil",
//     age:28,
//     isActive:true,
//     myData:[1,2,3,4,5],
//     myAddress: {
//         villa:'PAWAR,S',
//         data:`${arr}`,
//         myData:{
//             bye:"Bye"
//         }

//     },
//     0:'Hello'
// }

// console.log(obj);

// console.log(obj.myAddress.myData.bye);
// console.log(obj['age']);



// console.log(obj.name); (agar single chiz ko search krna ho to (obj.name) ya jo kay value hai vo print krna h 

// const obj = {
//     fruits: {
//         fruits1: "mango",
//         fruits2: "banana",
//         fruits3: "orange",
//         fruits4: "apple",
//         fruits5: "kiwi",
//     },
//     cars: {
//         car1: "bugati",
//         car2: "lambo",
//         car3: "ferrari",
//         car4: "scorpio,N",

//     },
//     Trees: {
//         Tree1: "appple tree",
//         Tree2: "banana tree",
//         Tree3: "orange tree",
//         Tree4: "mango tree",
//     }

// }
// console.log(obj.fruits.fruits4,);
// console.log(obj.cars.car4);
// console.log(obj.Trees.Tree3);



// const obj={
//     fname:"kapil",
//     Iname:"PAWAR",
//     age:"23",
//     city:"Bhopal",


// }
// for (let i in obj) {  
    // console.log(typeof i);
    // console.log(obj[i]);
    // console.log(`${i}:${obj[i]}`);
    
    
    
    
// }

// const myBiodata={
//     fname:"kapil",
//     lname:"PAWAR",
//     age:23,
//     address:{
//         villa:'PAWAR,S',
//         city:'multai',
//         pincode:'460661',

//     },
//      qualifications:{
//         mattrix:'72%',
//         12:'73%',
        
        
//      },
//      hobbies:{
//         movies:['Avengers',"dhurandar"],
//         cricket:["district"],
        
//      },

// }
// console.log(myBiodata.address.pincode);
// console.log(myBiodata.qualifications[12]);

// //run loop and print all hobbies 
// for(let i in myBiodata){
//     if ('hobbies'===i) {
//         for(let j in myBiodata [i]){
//             console.log(j);
            
//         }
        
//     }
// }
// console.log(myBiodata.hobbies.movies);
// / console.log(myBiodata['age']);

// console.log(Object.keys(myBiodata));

// agar keys chahiye to Object.keys print krna hai
// const data =Object.keys(myBiodata)
// // agar values chahiye to Object.values print krna hai
// const val=Object.values(myBiodata)
// const x =Object.x(myBiodata)
// console.log(data);
// console.log(val);
// console.log(x);


 // console.log (Object.freeze(myBiodata));
// console.log (Object.seal(myBiodata));

const data={
name: "kapil",
age:23

}
data.city='Bhopal'
Object.seal(data)
console.log(Object.isSealed(data));

Object.freeze(data)
console.log(Object.isFrozen(data));

data.age=30
console.log('data',data);
