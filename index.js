let id_message = document.getElementById("message");
let id_form = document.getElementById("form");
let id_text = document.getElementById("text");
let messages = []
function ShowMessage() {
    id_text.innerHTML = "";
    messages.forEach(item => {
        let p = document.createElement("p");
        p.textContent = item.text;
        id_text.appendChild(p);
    });
}
id_form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (id_message.value !== "") {
        let text = {
            id: Date.now(),
            text: id_message.value
        }
        messages.push(text);

        id_message.value = "";

        id_text.innerHTML = "";
        ShowMessage();

    }
});

