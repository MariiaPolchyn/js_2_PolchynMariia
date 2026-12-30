let baseUrl = "https://jsonplaceholder.typicode.com";
function getData(path, callback) {
    fetch(baseUrl + path)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            callback(data);
        });
}
function getId() {
    let parts = location.search.split("=");
    return parts[1];
}
function createElement(tag, text, className) {
    let element = document.createElement(tag);
    element.textContent = text;

    if (className) {
        element.className = className;
    }

    return element;
}
function showObject(object, parent) {
    for (let key in object) {
        if (typeof object[key] === "object") {
            let block = createElement("div", "", "inboard");
            block.append(createElement("b", key + ":"));
            showObject(object[key], block);
            parent.appendChild(block);
        } else {
            parent.append(createElement("p", key + ": " + object[key]));
        }
    }
}
