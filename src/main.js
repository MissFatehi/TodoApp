const taskInputEl =document.getElementById("taskInput");
const addBtnEl =document.getElementById("addBtn");
const todoListEl = document.getElementById("todoList");
const counterEl = document.getElementById("itemCounter");
const clearListBtn = document.getElementById("clearBtn");

const taskList = [];

addBtnEl.addEventListener("click" , ()=>{
    const task = taskInputEl.value;
    console.log(task);

    if ( task=== "" || task === " " ){
        return;
    }

    todoListEl.innerHTML= "";

    taskList.push(task);

    for( let i =0; i<taskList.length; i++){
        todoListEl.innerHTML +=`
            <li class="flex flex-row justify-start gap-4">
            <input type="checkbox"  >
            <span>${taskList[i]}</span> </li>`;}

    taskInputEl.value = "";

    counterEl.innerText= `${taskList.length} items left`;
})

clearListBtn.addEventListener("click" , ()=>{
    taskList.length=0;
    todoListEl.innerHTML='';
    counterEl.innerText= `${taskList.length} items left`;

})