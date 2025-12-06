console.log("Start");
setTimeout(()=>{
    console.log("This runs after 2 seconds (Asynchronous task)")
},2000)
console.log("End")

function fetchData(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Data Fetched Successfully");
        },2000)
    })
}
console.log("Fetching Data");
fetchData().then((message)=>{
    console.log(message)
})
console.log("Request Sent-waiting for response")

function fetchData(){
    return new Promise((resolve) => {
        setTimeout(()=>{
            resolve("Data Fetched Successfully(using Asyn/Await)!")
        },2000);
    })
}
async function getData() {
    console.log()
}