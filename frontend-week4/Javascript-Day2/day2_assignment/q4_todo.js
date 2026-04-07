const addbtn=document.getElementById("add-btn")
const inputbtn=document.getElementById("todo-input")
const lists=document.getElementById("todo-list")


let idcounter=1


addbtn.addEventListener("click",()=>{
    const value=inputbtn.value.trim()
    if(!value) return

    const li=document.createElement("li")
    li.dataset.id=idcounter;
    idcounter++
    li.innerHTML=`<span class="todo-text">${value}</span><button class="delete-btn">x</button>`

    lists.appendChild(li)
    inputbtn.value="";
})

lists.addEventListener("click",(e)=>{
    const li=e.target.closest("li");
    if(!li) return;

    if(e.target.closest(".delete-btn"))
    {
        li.remove();
        return;
    }
    if(e.target.closest(".todo-text"))
    {
        if(li.classList.contains("completed"))
        {
            li.classList.remove("completed")
        }
        else{
            li.classList.add("completed")
        }
        
        console.log("completed")
        return;
    }
})

lists.addEventListener("dblclick", (e) => {
    const textEl = e.target.closest(".todo-text");
    if (!textEl) return;

    const li = textEl.closest("li");
    const currentText = textEl.textContent;

    const inputEdit = document.createElement("input");
    inputEdit.type = "text";
    inputEdit.value = currentText;
    inputEdit.className = "edit-input";

    li.replaceChild(inputEdit, textEl);
    inputEdit.focus();

    function saveEdit() {
        const newText = inputEdit.value.trim();
        if (!newText) {
            li.remove(); 
            return;
        }

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = newText;

        li.replaceChild(span, inputEdit);
    }

    inputEdit.addEventListener("blur", saveEdit);

    inputEdit.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            inputEdit.blur();
        }
    });
});