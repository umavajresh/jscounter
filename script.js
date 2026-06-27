let bgimage = document.getElementById("bg");
let countdown = document.getElementById("cd");

let initialCountdown = parseInt(countdown.innerHTML);

let interval = setInterval(function() {
    initialCountdown = initialCountdown - 1;
    countdown.innerHTML = initialCountdown;
    
    // Responsive font size
    let newSize = Math.max(initialCountdown * 10, 30) + "px";
    countdown.style.fontSize = newSize;
    
    // Alternate images every 2 seconds
    let imagePath = initialCountdown % 2 === 0 ? "./assets/image1.jpg" : "./assets/image2.jpg";
    bgimage.src = imagePath;
    
    if(initialCountdown <= 0) {
        clearInterval(interval);
        countdown.innerHTML = "Done!";
    }
}, 1000);