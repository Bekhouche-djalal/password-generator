let caracters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",1,2,3,4,5,6,7,8,9,0,"!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "-", "_", "+", "=", "{", "}", "[", "]", "|", ":", ";", '"', "'", "<", ">", ",", ".", "?", "/", "~", "`", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "#", "$", "%", "^", "&", "*", "(", ")", "-", "_", "+", "=", "{", "}", "[", "]", "|", ":", ";", '"', "'", "<", ">", ",", ".", "?", "/", "~", "`"];
function generatePassword(length) {
    let password = "";
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * caracters.length);
        password += caracters[randomIndex];
    }
    document.getElementById("password-output").value = password;
}
let input = document.querySelector("#password-output");
input.addEventListener("click", () => {
input.select();
document.execCommand("copy");
alert("Password copied to clipboard!");
});
