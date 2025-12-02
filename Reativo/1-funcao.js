//function declaration
function saudacao(params) {
    console.log("hi")
}

saudacao()

//function expression
const boat = function (params) {
    console.log("hi")

    return true
}

let a = boat()

console.log(a)
