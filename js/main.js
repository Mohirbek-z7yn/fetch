const elList = document.querySelector(".js-list");

fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((result) => renderFunc(result));

function renderFunc(arr) {
    arr.forEach((el) => {
        const li = document.createElement("li");
        const elId = document.createElement("span");
        const elName = document.createElement("h2");
        const elEmail = document.createElement("p");
        const elPhone = document.createElement("p");

        elId.textContent = "ID: " + el.id;
        elName.textContent = el.name;
        elEmail.textContent = "Email: " + el.email;
        elPhone.textContent = "Phone: " + el.phone;

        li.append(elId, elName, elEmail, elPhone);
        elList.append(li);
    });
}