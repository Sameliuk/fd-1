let toggleIdColor = false
let toggleQueryColor = false

const n = 3

const elements = [
    document.getElementById("heading1"),
    document.getElementById("para1"),
    document.getElementById("para2"),
    document.getElementById("heading2"),
    document.getElementById("li1"),
    document.getElementById("li2"),
    document.getElementById("li3"),
    document.getElementById("li4"),
    document.getElementById("heading3"),
    document.getElementById("ol1"),
    document.getElementById("ol2"),
    document.getElementById("ol3"),
    document.getElementById("heading4"),
    document.getElementById("para3"),
]

const firstIndex = n % 10
const secondIndex = firstIndex + 1

function toggleColor(elem, toggle) {
    if (toggle) {
        elem.style.backgroundColor = "#ffcccb"
        elem.style.color = "#000"
    } else {
        elem.style.backgroundColor = ""
        elem.style.color = ""
    }
}

elements[firstIndex].addEventListener("click", () => {
    toggleIdColor = !toggleIdColor
    toggleColor(elements[firstIndex], toggleIdColor)
})

elements[secondIndex].addEventListener("click", () => {
    toggleQueryColor = !toggleQueryColor
    document.querySelector(`#${elements[secondIndex].id}`)
    toggleColor(elements[secondIndex], toggleQueryColor)
})

const img = document.getElementById("prague-img")
document.getElementById("add").addEventListener("click", () => {
    img.style.display = "block"
})
document.getElementById("increase").addEventListener("click", () => {
    img.width += 50
})
document.getElementById("decrease").addEventListener("click", () => {
    img.width -= 50
})
document.getElementById("remove").addEventListener("click", () => {
    img.style.display = "none"
})
