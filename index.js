const addBtn = document.querySelector(".text .btn");
const noteTitle = document.querySelector(".text .title");
const noteContent = document.querySelector(".text .content ");
const noteContainer = document.querySelector("#store .container");

noteContent.addEventListener("click", () => {
  noteTitle.classList.remove("hide");
  noteContent.style.height = "75px";
});

addBtn.addEventListener("click", () => {
  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();

  if (title === "" && content === "") {
    alert("Please fill the title or note");
    return;
  }

  const noteDiv = document.createElement("div");
  noteDiv.classList.add("to-do-store");

  noteDiv.innerHTML = `
        <h3>${title}</h3>
        <p>${content}</p>
        <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
        `;

  noteContainer.appendChild(noteDiv);
  noteTitle.value = ""
  noteContent.value = ""

  noteDiv.querySelector(".delete-btn").addEventListener("click",()=>{
    noteDiv.remove();
  });

});
