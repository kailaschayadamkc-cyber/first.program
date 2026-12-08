//accessing the parent
// let paragraph1=document.getElementById("second");
// console.log(paragraph1.parentElement);

//accessing the children
// let parent=document.getElementById("parent");
// console.log(parent.children);

// let parent1=document.getElementById("parent")
// console.log(parent1.children.length)


// let paragraph=document.createElement("p")
// paragraph.textContent="This is a new paragraph"
// document.getElementById("container").appendChild(paragraph);
// console.log(paragraph)

let parent2=document.getElementById("parent")
console.log(parent2.firstElementChild.textContent)
console.log(parent2.lastElementChild.textContent)


//accessing next siblong
let paragraph=document.getElementById("first")
console.log(paragraph.nextElementSibling.textContent)


//accessing previous sibling
let previous=document.getElementById("first")
console.log(previous.previousElementSibling.textContent)


let subjectlist=document.getElementById("subjects")

let subject1=document.createElement("li")
subject1.textContent="java";

let subject2=document.createElement("li")
subject2.textContent="Python"

let Subject3=document.createElement("li")
Subject3.textContent="JavaScript"

subjectlist.appendChild(subject1)
subjectlist.appendChild(subject2)
subjectlist.appendChild(Subject3)


let list=document.getElementById("list")

let first=document.createElement("li")
first.textContent="java"

let last=document.createElement("li")
last.textContent="javaScript"

list.append(first)
list.prepend(last)


//remove
document.getElementById("rmvbtn")
addEventListener("click",function(){
    document.getElementById("message").remove()
})
