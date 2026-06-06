const inputBox = document.getElementById("input")
const listContainer = document.getElementById("list-container")

function addTask(){
    if(inputBox.value===''){
        alert("Write Something");
    }else{
        let li = document.createElement("li");
        li.innerHTML=inputBox.value;
        listContainer.appendChild(li);

       let deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "❌"; // or use text like "Delete"
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.style.cursor = "pointer";
        deleteBtn.style.background = "#fff"

        // Delete functionality
        deleteBtn.onclick = function () {
            li.remove();
        };

        li.appendChild(deleteBtn);
        listContainer.appendChild(li);
    }
}