const taskInputEl =document.getElementById("taskInput");
const addBtnEl =document.getElementById("addBtn");
const todoListEl = document.getElementById("todoList");
const counterEl = document.getElementById("itemCounter");
const clearListBtn = document.getElementById("clearBtn");
const noTaskImgEl = document.getElementById("noTaskImg");
const allBtn = document.getElementById("all");
const activeBtn = document.getElementById("active");
const completedBtn = document.getElementById("completed");

const taskList = [];

addBtnEl.addEventListener("click" , ()=>{
    const task = taskInputEl.value;
    console.log(task);

    if ( task.trim()==="" ){
        taskInputEl.value="";
         return;
    }
     noTaskImgEl.classList.add("hidden");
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
    noTaskImgEl.classList.remove("hidden");
    counterEl.innerText= `${taskList.length} items left`;

})

allBtn.addEventListener("click", ()=>{
    allBtn.classList.add("active");
    activeBtn.classList.remove("active");
    completedBtn.classList.remove("active");
})

activeBtn.addEventListener("click", ()=>{
    allBtn.classList.remove("active");
    activeBtn.classList.add("active");
    completedBtn.classList.remove("active");
})

completedBtn.addEventListener("click", ()=>{
    allBtn.classList.remove("active");
    activeBtn.classList.remove("active");
    completedBtn.classList.add("active");
})