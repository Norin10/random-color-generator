
window.onload = function(){
    addColor();
}

for (let i = 0 ; i <= 34; i++){
    const box = document.createElement('div');
    box.classList.add('box');
    document.querySelector('.container').appendChild(box);
    box.style.cursor = 'pointer';
    box.addEventListener("mouseenter", () => {
    const color = box.innerHTML;
    box.style.boxShadow = `
        0 0 10px ${color},
        0 0 10px ${color},
        0 0 10px ${color}
    `;
});

box.addEventListener("mouseleave", () => {
    box.style.boxShadow = "none";
});

    box.addEventListener("click" ,   () =>{
        console.log(box.innerHTML);
        navigator.clipboard.writeText(box.innerHTML);
        console.log("Copied");
        toastr.success("Now you can use it!!", "Copied to clipboard", {timeOut:3000});
        
    });
}


const btn = document.querySelector('.btn');


function randomHexColor() {
    var chars = '0123456789abcdef';
    var color = '';
    var colorLength = 6;


    for (let i = 0 ; i < colorLength ; i++){
        var randomColor = Math.floor(Math.random() * chars.length);
        color += chars.substring(randomColor, randomColor + 1);
    }
    return "#" + color;
}
function addColor () {
    const boxes = document.querySelectorAll('.box');

    boxes.forEach(e => {
        var newColor = randomHexColor();

        e.style.backgroundColor = newColor;
        e.innerHTML = newColor;
    });
}
