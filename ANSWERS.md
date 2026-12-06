# Assignment 3 — Node.js Internals

## Q1 — Event Loop

The nodejs event loop is a Node.js mechanism where it runs the ready callbacks when call stack empty for example if we have a setTimeout first the a console.log second in script.js file when we run the script the script runs console.log synchronously first then the callback timer can run only after its delay has elapsed and the console log already run and the call stack is empty.

## Q2 — libuv

Node.js uses the libuv library to handle asynchronous I/O. For example reading a file is a task Libuv send it to its own thread where the worker will deligate this proccess to OS and it return the file data or an error to the worker or thread then Node.js runs the javascript callback on the main thread and passess it the file data or an error.


## Q3 — Asynchronous operations

When we need to read a file using fs.readFile the Node.js hands the file operation to Libuv worker pool where is handle the Async operation to a worker the worker delegate that task to OS while the OS reading the file the javascript main thread can keep runing the code while worker or thread busy on reading the file so when the OS read that file and return back its data  or an error. The event loop is scheduling the fs.readFile ready callback to call when node.js call it that call creates a new frame on the stack.


## Q4 — Call stack, event queue, and event loop

The call stack holds frames for function calls that have started and are still active for example if we have outer()  and  inside it inner() and we call outer() the inner()  will return first then the outer() so its LIFO or last in first out.
The event queue holds the ready callbacks while they wait for their turn to run.
The event loop is scheduling the ready callbacks to call when node js call it that call creates a new frame on the stack.


## Q5 — Thread pool and pool size

Node.js thread pool is actually the use of Libuv threads by Node.js and those threads live in a thread pool the default number of those threads are 4 but we can add threads up to 1024 threads as the Libuv library documentation and to do that we can add an enviroment variable using the key name 
UV_THREADPOOL_SIZE and the value is a number that describe the number of the threads we want.
in powershell terminal we can type :
```powershell
$env:UV_THREADPOOL_SIZE = '5'
node server.js
```


## Q6 — Blocking and non-blocking execution

To explain blocking and non-blocking execution we can use the below example
If we have fs.readFile and fs.readFileSync
the fs.readFile is Async operation that non-blocking work lets the main thread continue running other javascript code while the fs.readFileSync will pause the main thread until the fs.readFileSync is finish is execution.