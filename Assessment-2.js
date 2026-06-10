// Q-1
//output-20

// Q-2
//output-error

// Q-3
// function a(){
//     let x= 1;
//     function b(){
//         let y = 2;
//         function c(){
//             let z = 3;
//             function d(){
//                 let u = 4;
//                console.log(x);
//                 console.log(y);
//                 console.log(z);
//                 console.log(u);
//                 }
//                 d()
//             }
//             c()
//         }
//         b();
//     }
//     a();

    // Q-4
// function outer() {
//   let msg = "Hello";
//   return function inner() {
//     console.log(msg);
//   };
// }
// outer()(); 

// Q-5
// output - undefined

// Q-6
// function a(){
//     let x = 5;
//     function b(){
//         let y = 10;
//         function c(){
//             console.log(x);
//         }
//         c()
//     }
//     b();
// }
// a()

// Q-7
// output-Mohan

// Q-8
// function a(){
//     let i = "sahil";
//     function b(){
//         let j = "rohit"
//         function c(){
//             let k = "ram"
//             console.log(i);
//             console.log(j);
//             console.log(k);
//         }
//         c()
//     }
//     b()
// }
// a()

// Q-9
// function a(){
//     let x= 10;
//     function b(){
//         let y = 20;
//         function c(){
//             console.log(x);
//             console.log(y);
//         }
//         c();
//     }
//     b();
// }
// a()
// console.log(x);

//Q-10
// function createPrivate() {
//   let secret = "Hidden";
//   return function() {
//     console.log(secret);
//   };
// }
// const fn = createPrivate();
// fn(); 

//Q-11
// function outer(){
//     let count = 0;
//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner;
// }
// const result = outer();
// result();
// result();
// result();

//Q-12
// function reverseCounter(start=10) {
//   let count = start;
//   return function() {
//     console.log(count--);
//   };
// }
// const r = reverseCounter();
// r(); 
// r(); 
// r(); 

//Q-13
// function bankAccount() {
//   let balance = 0;
//   return {
//     deposit(amount){ balance += amount; },
//     withdraw(amount){ balance -= amount; },
//     checkBalance(){ console.log(balance); }
//   };
// }
// const acc = bankAccount();
// acc.deposit(100);
// acc.checkBalance(); 

//Q-14
// function createUser(name) {
//   return function() {
//     console.log(`Welcome ${name}`);
//   };
// }
// const u = createUser("Lovely");
// u(); 

//Q-15
// function login() {
//   let attempts = 0;
//   return function() {
//     attempts++;
//     if(attempts > 3) console.log("Account Locked");
//     else console.log("Attempt " + attempts);
//   };
// }
// const l = login();
// l(); l(); l(); l(); 

//Q-16
// function password(secret) {
//   return function() {
//     return secret;
//   };
// }
// const p = password("12345");
// console.log(p());

//Q-17
// function cart() {
//   let items = [];
//   return {
//     addItem(item){ items.push(item); },
//     removeItem(item){ items = items.filter(i => i!==item); },
//     showItems(){ console.log(items); }
//   };
// }
// const c = cart();
// c.addItem("Laptop");
// c.showItems(); 

//Q18
// function voting() {
//   let votedUsers = new Set();
//   return function(user) {
//     if(votedUsers.has(user)) console.log("Already Voted");
//     else { votedUsers.add(user); console.log("Vote Registered"); }
//   };
// }
// const v = voting();
// v("Ram"); v("Ram"); 

//Q-19
// function countExec(fn) {
//   let count = 0;
//   return function(...args) {
//     count++;
//     console.log("Executed:", count);
//     return fn(...args);
//   };
// }
// const hello = countExec(() => console.log("Hello"));
// hello(); hello();

//Q-20
// function expenseTracker() {
//   let total = 0;
//   return {
//     addExpense(amount){ total += amount; },
//     getTotal(){ console.log(total); }
//   };
// }
// const e = expenseTracker();
// e.addExpense(200);
// e.getTotal(); 

//Q-21
// (function() {
//   console.log("Welcome to JavaScript");
// })();

//Q-22
// (function(length, width) {
//   let area = length * width;
//   console.log("Area of Rectangle:", area);
// })(10, 5);

//Q-23
// const result = (function(a,b){
//      return a+b;
//  })(10,20)

//Q-24
// const module = (function() {
//   let secret = "Hidden";
//   return {
//     getSecret: function() { return secret; }
//   };
// })();
// console.log(module.getSecret()); 

//Q-25
// const counter = (function() {
//   let value = 0;
//   return {
//     increment(){ value++; console.log(value); },
//     decrement(){ value--; console.log(value); },
//     reset(){ value = 0; console.log(value); }
//   };
// })();
// counter.increment(); 
// counter.decrement(); 
// counter.reset();     

//Q-26
// function calculate(a, b, operation) {
//   return operation(a, b);
// }
// const add = (x,y)=>x+y;
// const sub = (x,y)=>x-y;
// const mul = (x,y)=>x*y;
// const div = (x,y)=>x/y;

// console.log(calculate(10,5,add)); 
// console.log(calculate(10,5,sub)); 
// console.log(calculate(10,5,mul)); 
// console.log(calculate(10,5,div)); 

//Q-27
// function repeat(n, fn) {
//   for(let i=0; i<n; i++) fn();
// }
// function sayHello() { console.log("Hello"); }
// repeat(3, sayHello);

//Q-28
// function logger(fn) {
//   return function(...args) {
//     console.log("[INFO]");
//     return fn(...args);
//   };
// }
// const login = logger(()=>console.log("User Logged In"));
// login(); 

//Q-29
// function timer(fn) {
//   return function(...args) {
//     const start = performance.now();
//     fn(...args);
//     const end = performance.now();
//     console.log("Execution Time:", (end-start), "ms");
//   };
// }
// const task = timer(()=>{ for(let i=0;i<1e6;i++){} });
// task();

//Q-30
// function wrapper(fn) {
//   let count = 0;
//   return function(...args) {
//     count++;
//     console.log("Called:", count);
//     return fn(...args);
//   };
// }
// const greet = wrapper(()=>console.log("Hi"));
// greet();
//  greet(); 
//  greet();

//Q-31
// const users = [ 
// {name:"Ram",age:25}, 
// {name:"Mohan",age:30}, 
// {name:"Amit",age:22} 
// ]; 
// Return: 
// [ 
// "Ram", 
// "Mohan", 
// "Amit" 
// ]
// const result = users.map(name=>name.name);
// console.log(result);

//Q-32
// const nums = [1,2,3,4,5]
// const result = nums.map(num=>num*num);
// console.log(result);

//Q-33
// const arr = [ 
// {name:"Laptop"}, 
// {name:"Mouse"}, 
// {name:"Keyboard"} 
// ] 
// const result = arr.map(geeta=>geeta.name);
// console.log(result);

//Q-34
// const arr = [1,2,3,4,5,6]
// const result = arr.filter(el=>el%2==0);
// console.log(result)

//Q-35
// const users = [ 
// {name:"Ram",age:25}, 
// {name:"Mohan",age:30}, 
// {name:"Amit",age:22} 
// ];
// const result = users.filter(geeta=>geeta.age>24);
// console.log(result);

//Q-36
// let products = [
//   { name: "Laptop", price: 1200 },
//   { name: "Phone", price: 800 },
//   { name: "Tablet", price: 1500 },
//   { name: "Headphones", price: 300 }
// ];

// let expensiveProducts = products.filter(product => product.price > 1000);
// console.log(expensiveProducts);

//Q-37
//  const nums=[10,20,30,40]
// const sum = nums.reduce((acc,curr)=>acc+curr);
// console.log(sum);

//Q-38
// const arr = [5,12,3,45,2]
//  const result = arr.reduce((acc,curr)=>curr>acc?curr:acc);
//  console.log(result)

//Q-39
// let arr = ["JavaScript", "React", "Node"];
// let totalChars = arr.reduce((sum, word) => sum + word.length, 0);
// console.log(totalChars); 

//Q-40
// const orders = [ 
//    { id:1, amount:5000, status:"completed" }, 
//    { id:2, amount:2000, status:"pending" }, 
//    { id:3, amount:7000, status:"completed" }, 
//    { id:4, amount:1000, status:"completed" } 
// ];
// const completedOrders = orders.filter(order => order.status === "completed");
// const totalRevenue = completedOrders.reduce((sum, order) => sum + order.amount, 0);
// const averageRevenue = totalRevenue / completedOrders.length;
// const highestAmount = completedOrders.reduce((max, order) => order.amount > max ? order.amount : max, 0);
// const orderIDs = completedOrders.map(order => order.id);

// console.log("Completed Orders:", completedOrders);
// console.log("Total Revenue:", totalRevenue);
// console.log("Average Revenue:", averageRevenue);
// console.log("Highest Order Amount:", highestAmount);
// console.log("Order IDs:", orderIDs);
