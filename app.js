// // const h2 = document.getElementById("h2")
// // console.log(h2)
// // const h1 = document.getElementsByClassName("h1")
// // console.log([1  ])
// const salom = document.querySelector("h1")
// const click = document.querySelector("button")
// const bogy = document.querySelector("body")
// // salom.className = "qoshiq"
// // salom.classList.add("salon")
// // salom.classList.add("ae")
// // salom.classList.remove("ae")
// // salom.classList.replace("salon", "olam")
// // salom.classList.toggle("salomm")
// function clickk(){
//     bogy.classList.toggle("dark")
//     salom.textContent = "hayr"
// }
// click.onclick = clickk



















// const boxs = document.querySelector(".boxs")
// const divvv = document.querySelector(".divvv")
// boxs.innerHTML =`
//     <div class="box">box1</div>
//     <div class="box">box2</div>
//     <div class="box">box3</div>
//     <div class="box">box4</div>
//     <div class="box">box5</div>
//     <div class="box">box6</div>
//     <div class="box">box7</div>
//     <div class="box">box8</div>
//     <div class="box">box9</div>
//     <div class="box">box10</div>
// `




// const boxlar = document.createElement("div")
// const div1 = document.createElement("div")
// const div2 = document.createElement("div")
// const div3 = document.createElement("div")
// const div4 = document.createElement("div")
// const div5 = document.createElement("div")

// div1.innerText = "box"
// div2.innerText = "box"
// div3.innerText = "box"
// div4.innerText = "box"
// div5.innerText = "box"



// div1.className = "div"
// div2.className = "div"
// div3.className = "div"
// div4.className = "div"
// div5.className = "div"

// boxlar.appendChild(div1)

// boxlar.appendChild(div2)

// boxlar.appendChild(div3)

// boxlar.appendChild(div4)

// boxlar.appendChild(div5)
// document.body.appendChild(boxlar)











// const bosh = document.createElement("div")
// const div1 = document.createElement("button")
// const div2 = document.createElement("div")
// const div3 = document.createElement("div")
// const div4 = document.createElement("div")
// const div5 = document.createElement("div")
// const div6 = document.createElement("div")
// const div7 = document.createElement("div")
// const div8 = document.createElement("div")
// const div9 = document.createElement("div")
// const div10 = document.createElement("div")

// div1.innerText = "div1"
// div2.innerText = "div2"
// div3.innerText = "div3"
// div4.innerText = "div4"
// div5.innerText = "div5"
// div6.innerText = "div6"
// div7.innerText = "div7"
// div8.innerText = "div8"
// div9.innerText = "div9"
// div10.innerText = "div10"


// div1.className = "div1"
// div2.className = "div2"
// div3.className = "div3"
// div4.className = "div4"
// div5.className = "div5"
// div6.className = "div6"
// div7.className = "div7"
// div8.className = "div8"
// div9.className = "div9"
// div10.className = "div10"






// function click1(){
//     div10.style.backgroundColor = "blue"
//     div1.style.backgroundColor = "deepskyblue"
// }
// div1.onclick = click1



// function click2(){
//     div9.style.backgroundColor = "red"
//      div2.style.backgroundColor = "cornflowerblue"
// }
// div2.onclick = click2



// function click3(){
//     div8.style.backgroundColor = "green"
//      div3.style.backgroundColor = "crimson"
// }
// div3.onclick = click3



// function click4(){
//     div7.style.backgroundColor = "yellow"
//      div4.style.backgroundColor = "chartreuse"
// }
// div4.onclick = click4



// function click5(){
//     div6.style.backgroundColor = "black"
//      div5.style.backgroundColor = "salmon"
// }
// div5.onclick = click5




















// bosh.append(div1,div2,div3,div4,div5,div6,div7,div8,div9,div10)
// document.body.append(bosh)



// console.log(bosh)





// const btn = document.querySelector(".btn")










// btn.onclick = function fn(){

//     let x = Math.floor(Math.random(1) *10) +1
//     console.log(x)





//     value = prompt("Dastur oylagan soni toping")

//     if (value === "x"){
//         alert("Tabriklaymiz siz oylagan soni topdingiz")
//     }else{
//         prompt("Dastur oylagan soni toping")
//     }
// }

// let value =0

// btn.onclick = function fn() {
  
//   let x = Math.floor(Math.random() * 10) + 1;

//   console.log(x);

//   value = prompt("dastur oylagan sonni toping");

//   if (value === "x") {
//        alert("tabriklaymiz siz oylagan sonni topdingiz!");
//   } else {
//        prompt("dastur oylaan sonni toping");
//   }
// };


// let value = 0;

// btn.onclick = function fn() {
//   let randomSon = Math.floor(Math.random() * 10) + 1;
//   console.log(randomSon);

//   value = prompt("Dastur o'ylagan sonni toping (1-10):");

//   if (value === randomSon) {
//     alert("Tabriklaymiz! Siz sonni topdingiz!");
//   } else {
//     alert("Xato! Qayta urinib ko'ring.");
//   }
// };
// const box = document.querySelector("#box");
// const form = document.querySelector("form");
// const input = document.querySelector("input");




// box.addEventListener("click", () => {
//   console.log("Clicked");
// });


// box.addEventListener("dblclick", () => {
//   console.log("Double Clicked");
// });


// box.addEventListener("mouseenter", () => {
//   box.style.backgroundColor = "red";
// });


// box.addEventListener("mouseleave", () => {
//   box.style.backgroundColor = "gold";
// });


// box.addEventListener("mousemove", () => {
//   console.log("Mouse moved");
// });


// form.addEventListener("submit", (event) => {
//   event.preventDefault();
//   console.log(input.value);
//   input.value = "";
// });


// const input = document.getElementById("task-input");
// const addBtn = document.getElementById("add-btn");
// const list = document.getElementById("task-list");
// const ochir = document.createElement("h1")
// ochir.textContent = "🛒"

// // const box = document.createElement("div")
// // box.className = "box"


// addBtn.addEventListener("click", (event)=>{
//   const li = document.createElement("li")
//   li.textContent = input.value
//   li.className = "li"
//   list.append(li,ochir)
//   // box.append(li,ochir)
//   event.preventDefault();
//   console.log(input.value);
//   input.value = "";
// }

// const div = document.querySelector("div")




// const box1 = document.createElement("div")
// box1.textContent = "1"
// box1.className = "box1"


// const box2 = document.createElement("div")
// box2.textContent = "2"
// box2.className = "box2"


// const box3 = document.createElement("div")
// box3.textContent = "3"
// box3.className = "box3"


// const box4 = document.createElement("div")
// box4.textContent = "4"
// box4.className = "box4"


// const box5 = document.createElement("div")
// box5.textContent = "5"
// box5.className = "box5"



// const box6 = document.createElement("div")
// box6.textContent = "6"
// box6.className = "box6"



// const box7 = document.createElement("div")
// box7.textContent = "7"
// box7.className = "box7"



// const box8 = document.createElement("div")
// box8.textContent = "8"
// box8.className = "box8"





// const box9 = document.createElement("div")
// box9.textContent = "9"
// box9.className = "box9"



// const box10 = document.createElement("div")
// box10.textContent = "10"
// box10.className = "box10"





// div.append(box1,box2,box3,box4,box5,box6,box7,box8,box9,box10)
// document.body.append(div)



// box1.addEventListener("click", ()=>{
//   div.removeChild(box7)
// })


// box2.addEventListener("click", ()=>{
//   div.removeChild(box5)
// })

// box3.addEventListener("click", ()=>{
//   div.removeChild(box1)
// })

// box4.addEventListener("click", ()=>{
//   div.removeChild(box2)
// })

// box5.addEventListener("click", ()=>{
//   div.removeChild(box10)
// })

// box6.addEventListener("click", ()=>{
//   div.removeChild(box3)
// })

// box7.addEventListener("click", ()=>{
//   div.removeChild(box9)
// })

// box8.addEventListener("click", ()=>{
//   div.removeChild(box8)
// })

// box9.addEventListener("click", ()=>{
//   div.removeChild(box4)
// })

// box10.addEventListener("click", ()=>{
//   div.removeChild(box6)
// })


// const title = document.querySelector("h1");
// if (title.hasAttribute("id")) {
//   console.log(title.getAttribute("id"));
//   console.log("Attribute mavjud");
// } else {
//   title.setAttribute("id", "title");
//   console.log("Attribute qo'shildi");
// }


// const img = document.createElement("img");
// img.setAttribute("src", "photo_2026-04-13_14-48-56.jpg");
// document.body.append(img);

// console.log(img);

// const input = document.createElement("input");
// input.placeholder = "Enter your name";
// document.body.append(input);

// const input2 = document.createElement("input");
// input2.setAttribute("placeholder", "Enter your name");
// document.body.append(input2);

// const title = document.querySelector("h1");
// title.removeAttribute("id");







// const form = document.forms;
// const form = document.querySelector("form");

// form.children[3].textContent = "Add";


// form.addEventListener("submit", (e) => {
//   e.preventDefault();

//   console.log(form.elements);

//   console.log(form.elements[0].value);
//   console.log(form.elements[1].value);
//   console.log(form.elements[2].value);

//   // form.elements[0].value = "";
//   // form.elements[1].value = "";
//   // form.elements[2].value = "";

//   form.reset();
// });




// const input = document.querySelector("input")
// const eye = document.createElement("button")
// eye.textContent = "korsatish"
// document.body.append(eye)


// eye.addEventListener("click", () => {
//   if(input.type === "password"){
//     input.type = "text"
//   }else{
//     input.type = "password"
//   }
// });

// const btn = document.querySelector(".btn");
// const yul = document.querySelector(".yul");

// btn.addEventListener("click", () => {
//   yul.classList.toggle("show");
// });





// const inpput = document.querySelector("input3")
// console.log(inpput);



