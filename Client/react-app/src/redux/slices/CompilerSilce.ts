import { createSlice } from '@reduxjs/toolkit';
// import {PayloadAction} from '@reduxjs/toolkit/react';
import type { PayloadAction } from '@reduxjs/toolkit'

export interface initialStateType {
    fullcode: {
        html: string,
        css: string,
        js: string,
    }
    currentLanguage: "html" | "css" | "js"

}

const initialState: initialStateType = {
    fullcode: {
        html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Todo App</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>My Todo List</h1>

        <div class="input-group">
            <input type="text" id="taskInput"
                placeholder="Enter your task...">
            <button id="addBtn">Add</button>
        </div>

        <ul id="taskList"></ul>
    </div>

    <script src="script.js"></script>
</body>
</html>
         `,
        css: `        
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f1f5f9;
    display: flex;
  align-items: center;
    justify-items: center
  height: 50vh;
    justify-content: center;
    padding: 80px 20px;
}

.container {
    background: white;
    padding: 25px;
    width: 100%;
    max-width: 450px;
    border-radius: 12px;
    box-shadow: 0 4px 15px #0001;
}

h1 {
    margin-bottom: 20px;
    text-align: center;
}

.input-group {
    display: flex;
    gap: 10px;
}

input {
    flex: 1;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 6px;
    outline: none;
}

button {
    padding: 12px 18px;
    border: none;
    background: #2563eb;
    color: white;
    border-radius: 6px;
    cursor: pointer;
}

ul {
    list-style: none;
    margin-top: 20px;
}

li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    background: #f8fafc;
    margin-bottom: 10px;
    border-radius: 6px;
}

.completed {
    text-decoration: line-through;
    color: gray;
}

.delete {
    background: #ef4444;
    padding: 7px 10px;
}

        `,
        js: `
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add task
addBtn.addEventListener("click", addTask);

function addTask() {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task;

    // Mark completed
    span.addEventListener("click", function () {
        span.classList.toggle("completed");
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete");

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
}

// Add task using Enter key
taskInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

        `,
    },
    currentLanguage: "html",
}

const compilerSlice = createSlice({
    name: "compilerSlice",
    initialState,
    reducers: {
        updateCurrentLanguage: (state, action: PayloadAction<initialStateType['currentLanguage']>) => {
            state.currentLanguage = action.payload
        },
        updateCodeValue: (state, action: PayloadAction<{ language: string, code: string }>) => {
            const { language, code } = action.payload
            state.fullcode[language as initialStateType['currentLanguage']] = code
        },
        updateCurrentCode: (state, action: PayloadAction<string>) => {
            state.fullcode[state.currentLanguage] = action.payload
        },
        updateFullcode:(state,action:PayloadAction<initialStateType["fullcode"]>)=>{
           state.fullcode = action.payload
        }
    }
});

export default compilerSlice.reducer
export const { updateCurrentLanguage, updateCurrentCode, updateCodeValue,updateFullcode } = compilerSlice.actions;