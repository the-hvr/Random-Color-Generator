let btn = document.querySelector("button");
let redbox = document.querySelector(".red");
let greenbox = document.querySelector(".green");
let bluebox = document.querySelector(".blue");


btn.addEventListener ( "click", function () {
    let color = getRandomColor();
    
    //update rgb values each
    redbox.innerText = color.red ;
    greenbox.innerText = color.green ;
    bluebox.innerText = color.blue ;

    let result = document.querySelector(".result");
    result.style.backgroundColor = `rgb(${color.red}, ${color.green}, ${color.blue})` ;
});

function getRandomColor() {
    let red   = Math.floor(Math.random() * 256 );
    let green = Math.floor(Math.random() * 256 );
    let blue = Math.floor(Math.random() * 256 );
    return { red , green, blue }
}