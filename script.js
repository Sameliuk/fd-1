document.getElementById("loadBtn").addEventListener("click", () => {
    fetch("https://randomuser.me/api/?results=5")
        .then((response) => response.json())
        .then((data) => {
            const users = data.results
            const resultDiv = document.getElementById("result")
            resultDiv.innerHTML = ""

            users.forEach((user) => {
                resultDiv.innerHTML += `
                    <div class="card">
                        <img src="${user.picture.large}" alt="User photo"><br><br>
                        <b>Імʼя:</b> ${user.name.first} ${user.name.last}<br>
                        <b>Місто:</b> ${user.location.city}<br>
                        <b>Поштовий індекс:</b> ${user.location.postcode}<br>
                        <b>Телефон:</b> ${user.phone}
                    </div>
                `
            })
        })
        .catch((error) => {
            document.getElementById("result").innerHTML =
                "Помилка завантаження даних"
            console.error(error)
        })
})
