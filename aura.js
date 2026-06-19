let slides=document.querySelector(".slides");
let dots= document.querySelectorAll(".dot");
let index=0;

function showslide(i){
    index = i;
    slides.computedStyleMap.transform="translateX("+(-3000*index)+"px)";
    dots.forEach(dot=> dot.classList.remove("active"));
    dots[index].classList.add("active");
}
dots.forEach((dot , i )=> {
    dot.addEventListener("click",()=>{
        showslide(i);

    });



});

setInterval(()=>{
    index++;
    if(index> dots.length -1){
        index =0;
    }
    showslide(index);
},4000);





/*profile page start*/




/*profile page End*/




function sendMessage(event) {
  event.preventDefault();
  document.getElementById("successMessage").style.display = "block";
}



function addToCart() {
  alert("Added to cart 🛍️");
}


function logout() {
  alert("You have been logged out");
}






function saveProfile() {
  let name = document.getElementById("nameInput").value;
  let bio = document.getElementById("bioInput").value;

  if (name === "" || bio === "") {
    alert("Please fill in all fields!");
  } else {
    alert("Profile saved successfully!");
  }
}
