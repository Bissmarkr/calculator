let diplay = document.querySelector("#display")

function clear() {
    diplay.value = "23"

}
function button(num) {
    diplay.value += num
}
function calculater() {
    try {
        diplay.value = eval(diplay.value);
    }
    catch (err) {
        alert("Invalid")
    }
}
function dele() {
    diplay.value = diplay.value.slice(0, -1)
}