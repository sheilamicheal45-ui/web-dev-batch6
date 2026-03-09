// microasychronous operations, on the other hand, allow multiple operations to be performed simultaneously without blocking the execution of other code. This is achieved through the use of callbacks, promises, and async/await syntax in JavaScript.

let success = true;
let promise = new Promise(function(resolve, reject) {if (success) {resolve("The operation was successful!");} else {reject("The operation rejected.");}});


const myPromise = new Promise((resolve, reject) => {if (success) {resolve("The operation was successful!");} else {reject("The operation rejected.");}});


myPromise.then(function(resolved) {console.log(resolved);}).catch(function(rejected) {console.log(rejected);});



// macro tasks are tasks that are executed after the current call stack is empty. They include tasks such as setTimeout, setInterval, and I/O operations. Microtasks, on the other hand, are tasks that are executed immediately after the current task is completed, before any other tasks in the event loop. They include tasks such as promises and process.nextTick() in Node.js.

setTimeout(() => {console.log("i run once after a delay")}, 4000)

// setinterval run repeatedly after a delay until it is stopped using clearInterval() method.
setInterval(() => {
    console.log("i run repeatedly after a delay")}, 2000)

    console.log("wema and clare fought online")