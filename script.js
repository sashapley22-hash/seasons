let title = document.getElementById("title");
let text = document.getElementById("text");
let image = document.getElementById("image");
let body = document.getElementById("body");

function season(name) {
    if (name == "spring") {
        title.innerHTML = "Весна";
        text.innerHTML = "Це пора пробудження природи, коли навколо розквітають перші квіти та стає помітно тепліше. З кожним днем сонце гріє все яскравіше, наповнюючи все довкола життєвою енергією.";
        text.style.color = "#47771f";
        body.style.backgroundColor = "lightgreen";
        image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTovub-6slxSpYR8_B28U7P3yZ2GjwlQ-TR6I9ox4espQ&s=10";
        title.style.color = "#305b0d";
    }

    if (name == "summer") {
        title.innerHTML = "Літо";
        text.innerHTML = "Це найтепліша пора року, яка дарує нам довгі сонячні дні та чудову можливість для відпочинку. У цей час уся природа пишно зеленіє, а люди насолоджуються теплом і яскравими фарбами.";
        body.style.backgroundColor = "lightyellow";
        text.style.color = "#7b8922";
        title.style.color = "#7c7132";
        image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpyugEsT2fTfIMMXubrB8Uei0kJE3FDP5z2kIIvLWIMg&s=10";
    }

    if (name == "autumn") {
        title.innerHTML = "Осінь";
        text.innerHTML = "Це мальовнича пора золотого листя та щедрого збору врожаю. Погода поступово стає проходнішою, нагадуючи про спокійний перехід до зимових днів.";
        body.style.backgroundColor = "orange";
        text.style.color = "#ab5b25";
        title.style.color = "#b72424";
        image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh7omWeoTWdV-vTK_YI3eaCcJcpLIi6sb9eV27yNsjIw&s=10";
    }

    if (name == "winter") {
        title.innerHTML = "Зима";
        text.innerHTML = "Це чарівна та холодна пора року, коли все довкола вкривається білосніжною сніговою ковдрою. Морозні дні приносять особливий затишок і зимові розваги.";
        body.style.backgroundColor = "#dff6ff";
        text.style.color = "#29b798";
        title.style.color = "#1d9172";
        image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIBuhosnf-XXaVBXTZWJ7n4BSTPQ2OvpvFUilt_KyGZw&s=10";
    }
}