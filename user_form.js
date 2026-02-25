"use strict"


let name = prompt("Як тебе звати?", "");
let age = +prompt("Скільки тобі років?", "");

while (age == null || isNaN(age) || age == "") {
    alert("Введіть коректні дані!");упкукпук
    age = +prompt("Скільки тобі років?", "");
}

if (age < 13) {
    alert("Ти ше замалий(замала)");
} else if (age >= 13 && age < 18) {
    alert("Ти підліток");
} else {
    alert("Ти вже дорослий(доросла)");
}

////////////////////

