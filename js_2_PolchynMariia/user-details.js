let userBlock = document.getElementById("user");
let postsBlock = document.getElementById("posts");
let postsButton = document.getElementById("postsButton");
let userId = getId();
function showUser(user) {
    let card = createElement("div", "", "card");
    showObject(user, card);
    userBlock.append(card);
}
function showPosts(posts) {
    postsBlock.innerHTML = "";
    for (let i = 0; i < posts.length; i++) {
        let post = posts[i];

        let card = createElement("div", "", "card");
        let title = createElement("p", post.title);
        let link = createElement("a", "Post details", "button");

        link.href = "post-details.html?id=" + post.id;

        card.appendChild(title);
        card.appendChild(link);
        postsBlock.append(card);
    }
}
function loadPosts() {
    getData("/users/" + userId + "/posts", showPosts);
}

getData("/users/" + userId, showUser);
postsButton.addEventListener("click", loadPosts);
