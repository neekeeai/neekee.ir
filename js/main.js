/* =====================================
   NEEKEE AI WEBSITE JAVASCRIPT
===================================== */


// Mobile menu preparation

document.addEventListener(
"DOMContentLoaded",
function(){


const menuButton =
document.querySelector(".menu-button");


const menu =
document.querySelector(".menu");


if(menuButton && menu){


menuButton.addEventListener(
"click",
function(){


menu.classList.toggle("active");


});


}


});




// Smooth scrolling for internal links

document.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor => {


anchor.addEventListener(
"click",
function(e){


e.preventDefault();


document.querySelector(
this.getAttribute("href")
)
.scrollIntoView({

behavior:"smooth"

});


});


});





// Add animation when elements appear

const observer =
new IntersectionObserver(
(entries)=>{


entries.forEach(
(entry)=>{


if(entry.isIntersecting){


entry.target.classList.add(
"show"
);


}


});


},
{

threshold:0.15

});




document.querySelectorAll(
".card, .project-card"
)
.forEach(
(element)=>{


observer.observe(element);


});
