
let input = 'I topi non avevano nipoti!'

console.log(`La frase ${input} è palindroma? ${isPalindromo(input)}`);


function isPalindromo(string) {

    string = string.replace(/\W/g, "").toLowerCase()

    test = string.split("").reverse()

    test = test.reduce((acc, lettera) => acc + lettera)

    if (test == string) {
        return true
    }
    else {
        return false
    }
}