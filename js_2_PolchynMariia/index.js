let usersBlock = document.getElementById("users");
function showUsers(users) {
    for (let i = 0; i < users.length; i++) {
        let user = users[i];
        let card = createElement("div", "", "card");
        let id = createElement("p", "id: " + user.id);
        let name = createElement("h3", user.name);
        let email = createElement("p", "email: " + user.email);
        let link = createElement("a", "Details", "button");
        link.href = "user-details.html?id=" + user.id;
        card.appendChild(id);
        card.appendChild(name);
        card.appendChild(email);
        card.appendChild(link);
        usersBlock.append(card);
    }
}
getData("/users", showUsers);
