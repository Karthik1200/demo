let a = 1000;
let b = 200;
let c = 45;
let d = 1500;

if (a >= b && a >= c && a >= d) {
    // a is the largest
    if (b >= c && b >= d) {
        if (c >= d) {
            console.log("1st:a=" + a);
            console.log("2nd:b=" + b);
            console.log("3rd:c=" + c);
            console.log("4th:d=" + d);
        } else {
            console.log("1st:a=" + a);
            console.log("2nd:b=" + b);
            console.log("3rd:d=" + d);
            console.log("4th:c=" + c);
        }
    } else if (c >= b && c >= d) {
        if (b >= d) {
            console.log("1st:a=" + a);
            console.log("2nd:c=" + c);
            console.log("3rd:b=" + b);
            console.log("4th:d=" + d);
        } else {
            console.log("1st:a=" + a);
            console.log("2nd:c=" + c);
            console.log("3rd:d=" + d);
            console.log("4th:b=" + b);
        }
    } else {
        if (b >= c) {
            console.log("1st:a=" + a);
            console.log("2nd:d=" + d);
            console.log("3rd:b=" + b);
            console.log("4th:c=" + c);
        } else {
            console.log("1st:a=" + a);
            console.log("2nd:d=" + d);
            console.log("3rd:c=" + c);
            console.log("4th:b=" + b);
        }
    }
} else if (b >= a && b >= c && b >= d) {
    // b is the largest
    if (a >= c && a >= d) {
        if (c >= d) {
            console.log("1st:b=" + b);
            console.log("2nd:a=" + a);
            console.log("3rd:c=" + c);
            console.log("4th:d=" + d);
        } else {
            console.log("1st:b=" + b);
            console.log("2nd:a=" + a);
            console.log("3rd:d=" + d);
            console.log("4th:c=" + c);
        }
    } else if (c >= a && c >= d) {
        if (a >= d) {
            console.log("1st:b=" + b);
            console.log("2nd:c=" + c);
            console.log("3rd:a=" + a);
            console.log("4th:d=" + d);
        } else {
            console.log("1st:b=" + b);
            console.log("2nd:c=" + c);
            console.log("3rd:d=" + d);
            console.log("4th:a=" + a);
        }
    } else {
        if (a >= c) {
            console.log("1st:b=" + b);
            console.log("2nd:d=" + d);
            console.log("3rd:a=" + a);
            console.log("4th:c=" + c);
        } else {
            console.log("1st:b=" + b);
            console.log("2nd:d=" + d);
            console.log("3rd:c=" + c);
            console.log("4th:a=" + a);
        }
    }
} else if (c >= a && c >= b && c >= d) {
    // c is the largest
    if (a >= b && a >= d) {
        if (b >= d) {
            console.log("1st:c=" + c);
            console.log("2nd:a=" + a);
            console.log("3rd:b=" + b);
            console.log("4th:d=" + d);
        } else {
            console.log("1st:c=" + c);
            console.log("2nd:a=" + a);
            console.log("3rd:d=" + d);
            console.log("4th:b=" + b);
        }
    } else if (b >= a && b >= d) {
        if (a >= d) {
            console.log("1st:c=" + c);
            console.log("2nd:b=" + b);
            console.log("3rd:a=" + a);
            console.log("4th:d=" + d);
        } else {
            console.log("1st:c=" + c);
            console.log("2nd:b=" + b);
            console.log("3rd:d=" + d);
            console.log("4th:a=" + a);
        }
    } else {
        if (a >= b) {
            console.log("1st:c=" + c);
            console.log("2nd:d=" + d);
            console.log("3rd:a=" + a);
            console.log("4th:b=" + b);
        } else {
            console.log("1st:c=" + c);
            console.log("2nd:d=" + d);
            console.log("3rd:b=" + b);
            console.log("4th:a=" + a);
        }
    }
} else {
    // d is the largest
    if (a >= b && a >= c) {
        if (b >= c) {
            console.log("1st:d=" + d);
            console.log("2nd:a=" + a);
            console.log("3rd:b=" + b);
            console.log("4th:c=" + c);
        } else {
            console.log("1st:d=" + d);
            console.log("2nd:a=" + a);
            console.log("3rd:c=" + c);
            console.log("4th:b=" + b);
        }
    } else if (b >= a && b >= c) {
        if (a >= c) {
            console.log("1st:d=" + d);
            console.log("2nd:b=" + b);
            console.log("3rd:a=" + a);
            console.log("4th:c=" + c);
        } else {
            console.log("1st:d=" + d);
            console.log("2nd:b=" + b);
            console.log("3rd:c=" + c);
            console.log("4th:a=" + a);
        }
    } else {
        if (a >= b) {
            console.log("1st:d=" + d);
            console.log("2nd:c=" + c);
            console.log("3rd:a=" + a);
            console.log("4th:b=" + b);
        } else {
            console.log("1st:d=" + d);
            console.log("2nd:c=" + c);
            console.log("3rd:b=" + b);
            console.log("4th:a=" + a);
        }
    }
}
