let a= 100000
var b=200
const c=4500

if(a>=b && a>=c){
    if(b>=c){
        console.log("1st:a="+a)
        console.log("2nd:b="+b)
        console.log("3rd:c="+c)
    }else{
        console.log("1st:a="+a)
        console.log("2nd:c="+c)
        console.log("3rd:b="+b)
    }
}else if(b>=a && b>=c){
    if(a>=c){
        console.log("1st:b="+b)
        console.log("2nd:a="+a)
        console.log("3rd:c="+c)
    }else{
        console.log("1st:b=" + b)
        console.log("2nd:c=" + c)
        console.log("3rd:a=" + a)
    }
}else{
    if(a<=b){
        console.log("1st:c="+c)
        console.log("2nd:a="+a)
        console.log("3rd:b="+b)
    }else{
        console.log("1st:c="+c)
        console.log("2nd:b="+b)
        console.log("3rd:a="+a)
    }
}