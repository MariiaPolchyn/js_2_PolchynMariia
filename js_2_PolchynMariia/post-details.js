let postBlock = document.getElementById("post");
let commentsBlock = document.getElementById("comments");
let postId = getId();
function showPost(post) {
    let card = createElement("div", "", "card");
    showObject(post, card);
    postBlock.append(card);
}
function showComments(comments) {
    for (let i = 0; i < comments.length; i++) {
        let card = createElement("div", "", "card");
        showObject(comments[i], card);
        commentsBlock.appendChild(card);
    }
}

getData("/posts/" + postId, showPost);
getData("/posts/" + postId + "/comments", showComments);
