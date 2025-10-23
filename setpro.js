//....timers and promises...//
//set time out:it will wait until the timeout,sysnchronous//
/*console.log("before time out")
setTimeout(function() {
    console.log("inside time out")
}, 8000)*/

//set time interval:until the program execution,asynchronous//
/*let count=0;
let interval=setInterval(function(){
    console.log(count);
    count=count+1;
    if(count==5)
   {
    clearInterval(interval)
   }
},1000);*/

//promises:3 types-resolve,reject,pending//
//...using async...//
/*async function register(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("user registered");
            resolve()
        },1000);
    })
}
async function login(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("user logged in");
            resolve()
        },1000);
    })
}
async function datafetch(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("user datafetch");
            resolve()
        },1000);
    })
}
async function displaydata(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("displaydata");
            resolve()
        },1000);
    })
}       
async function user()
{
    await register();
    await login();
    await datafetch();
    await displaydata();
}
user();*/

//..without using async..//
/*function registered(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("registered");
            resolve()
        },1000);
    })
}       
function login(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("logged in");
            resolve()
        },1000);
    })
}           
function fetchdata(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("fetchdata");
            resolve()
        },1000);
    })
}       
function displaydata(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("displaydata");
            resolve()
        },1000);
    })
} 
registered()
.then(()=>login())
.then(()=>fetchdata())
.then(()=>displaydata())
.catch(()=>console.log("error"))
.finally(()=>console.log("final block is exectued"))*/