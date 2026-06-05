function addTask(){

let taskInput =

document.getElementById("taskInput");

let taskValue = taskInput.value;

let li =

document.createElement("li");

li.innerText = taskValue;

document.getElementById("taskList")

.appendChild(li);

taskInput.value = "";

}