let bgimage = document.getElementById("bg");
let countdown = document.getElementById("cd");

let initialCountdown = countdown.innerHTML

let interval = setInterval(function() {
    initialCountdown = initialCountdown - 1;
    countdown.innerHTML = initialCountdown;
    countdown.style.fontSize = initialCountdown*10 + "px";
    

    
    // Alternate images every 2 seconds
    let imagePath = initialCountdown % 2 === 0 ? "./assets/image1.jpg" : "./assets/image2.jpg"
    bgimage.src = imagePath;
    
    if(initialCountdown <= 0) {
        clearInterval(interval);
    }
}, 1000);