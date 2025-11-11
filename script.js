
let aboutButton = document.getElementById("aboutButton")
let timeToVisistButton = document.getElementById("timeToVisistButton")
let attractionButton = document.getElementById("attractionButton");

let aboutdivContainer = document.getElementById("aboutDescription");
let timeToVisitdivContainer = document.getElementById("timeToVisitDescription");
let atteactiondivContainer = document.getElementById("attractionDiscription");

function aboutBtn(){
    aboutButton.classList.add("btnStyle");
    attractionButton.classList.remove("btnStyle");
    timeToVisistButton.classList.remove("btnStyle")
    timeToVisitdivContainer.classList.add("d-none");
    atteactiondivContainer.classList.add("d-none");
    aboutdivContainer.classList.remove("d-none")

}
function timeToVisitBtn(){
    timeToVisistButton.classList.add("btnStyle");
    aboutButton.classList.remove("btnStyle");
    attractionButton.classList.remove("btnStyle");
    aboutdivContainer.classList.add("d-none");
    atteactiondivContainer.classList.add("d-none");
    timeToVisitdivContainer.classList.remove("d-none");

}
function attractionBtn(){
    timeToVisistButton.classList.remove("btnStyle");
    aboutButton.classList.remove("btnStyle");
    attractionButton.classList.add("btnStyle");

    aboutdivContainer.classList.add("d-none");
    atteactiondivContainer.classList.remove("d-none");
    timeToVisitdivContainer.classList.add("d-none");
}
