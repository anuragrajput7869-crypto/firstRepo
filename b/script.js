// Add comment logic
function addComment() {
  const box = document.getElementById("commentBox");
  const list = document.getElementById("commentList");

  if (box.value.trim() === "") {
    alert("Please write something!");
    return;
  }

  const newComment = document.createElement("p");
  newComment.textContent = "💬 " + box.value;
  list.appendChild(newComment);
  box.value = "";
}
