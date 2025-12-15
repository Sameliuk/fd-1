document.getElementById("myForm").addEventListener("submit", function (e) {
    e.preventDefault()
    let valid = true
    let errors = []

    const name = document.getElementById("name").value.trim()
    const group = document.getElementById("group").value.trim()
    const variantInput = document.getElementById("variant").value.trim()
    const phone = document.getElementById("phone").value.trim()
    const email = document.getElementById("email").value.trim()
    const chosenColor = document.getElementById("chosenColor").value

    const nameRegex = /^[А-Яа-яЇїІіЄєҐґ]+\s[А-Я]\.[А-Я]\.$/
    const groupRegex = /^[А-ЯІ]{2}-\d{2}$/
    const variantRegex = /^\d+$/
    const phoneRegex = /^\d{3}-\d{3}-\d{4}$/
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/

    if (!nameRegex.test(name)) {
        valid = false
        errors.push("ПІБ")
    }
    if (!groupRegex.test(group)) {
        valid = false
        errors.push("Група")
    }
    if (!variantRegex.test(variantInput)) {
        valid = false
        errors.push("Варіант")
    }
    if (!phoneRegex.test(phone)) {
        valid = false
        errors.push("Телефон")
    }
    if (!emailRegex.test(email)) {
        valid = false
        errors.push("Пошта")
    }

    const resultDiv = document.getElementById("result")
    if (valid) {
        alert(
            `Введена інформація:\nПІБ: ${name}\nГрупа: ${group}\nВаріант: ${variantInput}\nТелефон: ${phone}\nПошта: ${email}\nВибраний колір: ${chosenColor}`
        )
        resultDiv.innerHTML = ""

        const table = document.getElementById("myTable")
        table.innerHTML = ""
        const rows = 6
        const cols = 6
        const variantNumber = parseInt(variantInput)

        function getRandomColor() {
            const r = Math.floor(Math.random() * 256)
            const g = Math.floor(Math.random() * 256)
            const b = Math.floor(Math.random() * 256)
            return `rgb(${r},${g},${b})`
        }

        let count = 1
        for (let i = 0; i < rows; i++) {
            const tr = table.insertRow()
            for (let j = 0; j < cols; j++) {
                const td = tr.insertCell()
                td.textContent = count

                if (count === variantNumber) {
                    td.addEventListener("mouseover", () => {
                        td.style.backgroundColor = getRandomColor()
                    })

                    td.addEventListener("click", () => {
                        td.style.backgroundColor = chosenColor
                    })

                    td.addEventListener("dblclick", () => {
                        for (let k = 0; k < rows; k++) {
                            const colIndex = cols - 1 - k
                            table.rows[k].cells[
                                colIndex
                            ].style.backgroundColor = chosenColor
                        }
                    })
                }

                count++
            }
        }
    } else {
        resultDiv.innerHTML = "Помилки у полях: " + errors.join(", ")
    }
})
