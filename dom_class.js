// // Selectors in DOM

// // class ----- (.classname) is used to select elements with a specific class attribute.

// // id ----- (#idname) is used to select a single element with a specific id attribute.

// // tag ---- - (tagname) is used to select all elements with a specific tag name.

// // getElementById()
// // getElementsByClassName()
// // getElementsByTagName()
// // querySelector()
// // querySelectorAll()

// // getElementById() : method is used to select an element by its id attribute. It returns a single element that matches the specified id. If no element with the specified id exists, it returns null.

// const farabale = document.getElementById("john");
// const lawal = document.getElementById("demola");
// // console.log(farabale); // Output: <div class="bolu" id="john">...</div>

// // getElementsByClassName() : method is used to select elements by their class attribute. It returns a live HTMLCollection of all elements that match the specified class name. If no elements with the specified class name exist, it returns an empty HTMLCollection.

// const abudu = document.getElementsByClassName("hhhs");

// abudu[0].id = "abubu_id"

// const abudu1 = document.getElementsByClassName("wsss")
// console.log(abudu[0])
// // console.log(abudu1)

// // getElementsByTagName() : method is used to select elements by their tag name. It returns a live HTMLCollection of all elements that match the specified tag name. If no elements with the specified tag name exist, it returns an empty HTMLCollection.

// const h1ssss = document.getElementsByTagName("h1")

// // console.log(h1ssss)

// // querySelector() : method is used to select the first element that matches a specified CSS selector. It returns the first element that matches the selector, or null if no matching element is found.

// // const pickAbudu = document.querySelector(".wsss")
// const pickAbudu = document.querySelector("h1")
// const pickDemola = document.querySelector("#demola")

// const pickAbudu2 = document.querySelectorAll(".hhhs")
// // console.log(pickAbudu2)
// // console.log(pickAbudu)

// const love = document.getElementById("lawal")

// love.style.color = "blue"
// love.style.fontSize = "4rem"
// love.style.textAlign = "center"
// love.style.fontFamily = "Arial, sans-serif, vandana"

// const pickYoo = document.getElementById("yooo")
// pickYoo.className = "yooo demola john"

// // pickYoo.classList.ad

// console.log(pickYoo)

// love.textContent = "Bolu Lawal"
// love.innerText = "John Paul"

// // love.className = "john demola"
// love.classList.add("john", "demola")
// love.classList.remove("john")

// console.log(love)

// const demo = document.querySelector(".demo")

// demo.id = "demo_id"

// console.log(demo)

// const pickRii = document.querySelector(".riri")

// pickRii.textContent = "Rihanat"
// pickRii.innerText = "Riri"
// pickRii.style.color = "green"
// pickRii.style.fontSize = "4rem"

// // pickRii.className = "rii eshanor"
// pickRii.classList.add("rii" ,  "eshanor")

// pickRii.id = "rii"
// // console.log(pickRii)

// const pickBolu =  document.querySelector(".bolu")

// // pickBolu.innerHTML = "<h1> Just created </h1>"

// // CREATING ELEMENT

// const body1 = document.querySelector("body")
// const pickbread = document.querySelector(".bread")

// let createDiv = document.createElement("div")
// createDiv.classList.add("new_div", "paul")
// createDiv.id = "div_id"
// createDiv.innerText = "This div was created dynamically"
// createDiv.style.fontSize = "2rem"
// createDiv.style.color = "blue"
// createDiv.style.fontFamily = "sans-serif, vandana"
// pickbread.appendChild(createDiv)
// console.log(createDiv)

// const pickFirst_ul = document.querySelector(".first_ul")

// const fourthItem = document.createElement("li")
// fourthItem.innerText = "item 4"
// fourthItem.classList.add("li", "li_item")
// fourthItem.id = "4"
// // pickFirst_ul.appendChild(fourthItem)
// pickFirst_ul.append(fourthItem)

// console.log(fourthItem);

// // EVENTS

// // Event Listeners are used to handle user interactions and events in JavaScript. They allow you to execute a function or a block of code when a specific event occurs on an element. Common events include clicks, mouse movements, keyboard input, and form submissions.

// // EVENT Types:

// // click : triggered when an element is clicked.
// // mouseover : triggered when the mouse pointer is moved over an element.
// // submit : triggered when a form is submitted.
// // keydown : triggered when a key is pressed down.
// // keyup : triggered when a key is released.
// // change : triggered when the value of an input element changes.
// // load : triggered when the page has finished loading.
// // dblclick : triggered when an element is double-clicked.
// // focus : triggered when an element receives focus (e.g., when a user clicks on an input field).

// // addEventListener() : method is used to attach an event handler to an element. It takes two arguments: the type of event to listen for (e.g., "click", "mouseover", "submit") and the function to execute when the event occurs.

// const pickBtn = document.querySelector(".btn_click")

// pickBtn.addEventListener("dblclick", ()=>{
//     // console.log("A click just occured ")
//     // alert("I just got clicked")

//     pickBtn.innerText = "Clicked"
// } );

// const play = document.querySelector(".play")

// play.addEventListener("click", ()=>{
//     // console.log("working")
//     play.style.color = "brown"
//     play.style.fontSize = "4rem"
// })

let nameInput = document.getElementById("name");
let emailiInput = document.getElementById("email");
let submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click",  (e) => {
  //e is the event object that contains information about the event that occurred. By calling e.preventDefault(), we prevent the form from being submitted and the page from refreshing, allowing us to handle the form data using JavaScript instead.

  e.preventDefault();

  const userDetails = {
    userName: nameInput.value,
    userEmail: emailiInput.value,
  };

  console.log(userDetails);
  // console.log(emailiInput)

  nameInput.value = "";
  emailiInput.value = "";

  submitBtn.textContent = "Submitted";
});

const getJooke = async () => {
  try {
    let response = await fetch("");
    let joke = await response.json();
    let jokeData = await joke;
    alert(jokeData)
    return jokeData;
  } catch (err) {
    alert(err);
  }
};

getJooke()