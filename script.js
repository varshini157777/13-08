const inputText= document.getElementById("inputText");
const taskBtn =document.getElementById("taskBtn");
const tasklist=document.getElementById("tasklist");
taskBtn.addEventListener('click', () => {

    taskText = inputText.value;
    newTask = document.createElement('LI');
    newTask.textContent=taskText;
    taskList.appendChild(newTask);
    inputText.Value='';
})
taskList.addEventListener('click', (e) => {
    if(e.target.tagName === 'LI') {
        e.target.classList.toggle('completed'); //mark as completed
    }
})