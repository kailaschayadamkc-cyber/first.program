// let id=document.getElementById("btn")
// console.log(id)

// let d=document.getElementsByClassName("para")
// console.log(d)

// let tag=document.getElementsByTagName("h1")
// console.log(tag)



// let a=document.querySelector(".para")
// console.log(a)

// let b=document.querySelectorAll(".para")
// console.log(b)

// //selecting using dom
// let p=document.getElementById("id")
// console.log(p)
// let q=document.getElementsByClassName("list")
// console.log(q)

// let p1=document.querySelector("#btn")
// console.log(p1)
// let q1=document.querySelectorAll(".list")
// console.log(q1)


// let id=document.getElementById("demo").innerHTML
// console.log(id)


// let id1=document.getElementById("demo").innerText
// console.log(id1)


// let text=document.getElementById("demo")
// text.textContent="new heading";
// console.log(text)

//modifying css style using DOM

// let heading=document.getElementById("heading")
// heading.style.color="blue"
// heading.style.backgroundColor="red";
// heading.style.fontSize="20px";



//get attribute
// let link=document.getElementById("link")
// console.log(link.getAttribute("href"))

//set attribute
// let image=document.getElementById("photo")
// image.setAttribute("src","profile.jpg")
// console.log(image.getAttribute("src"))




// function changeLink(){
//     document.getElementById("mylink")
//     .setAttribute("href","https://wikipedia.org")
// }

// function showMessage(){
//     document.getElementById("result").textContent="button clicked successfully";
// }


let button=document.getElementById("btn")
button.addEventListener("click",function(){
    document.getElementById("result").textContent="hi students"
})

let input1=document.getElementById("username")
let output1=document.getElementById("output")

input1.addEventListener("input",function(){
    output1.textContent="Hello"+input1.value; 
})
