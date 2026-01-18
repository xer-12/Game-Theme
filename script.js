
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
// background
const img = new Image();
img.src = 'imge/images/map2.png';

//character (32x32)
const img2 = new Image();
const sprite = new Image();
img2.src = 'imge/images/chara1.png';

// Character animation variables
let charX = 50;
let charY = 282;
let frame = 0;

// Function to draw the background
function drawBackground() {
    const tileSize = 30;  
    const skyHeight = 14;
  
    for (let x = 0; x < canvas.width; x += tileSize) {
        ctx.drawImage(img, 0, 33, 14, 14, x, 0, tileSize, tileSize);
        ctx.drawImage(img, 0, 33, 14, 14, x, 14, tileSize, tileSize);
        ctx.drawImage(img, 18, 33, 10, 14, x, skyHeight+(tileSize), tileSize, tileSize);
        ctx.drawImage(img, 18, 33, 10, 14, x, skyHeight+(tileSize*2), tileSize, tileSize);
        ctx.drawImage(img, 18, 33, 10, 14, x, skyHeight+(tileSize*3), tileSize, tileSize);
        ctx.drawImage(img, 18, 36, 10, 14, x, skyHeight+(tileSize*2), tileSize, tileSize);
        ctx.drawImage(img, 18, 36, 10, 14, x, skyHeight+(tileSize*3), tileSize, tileSize);
        ctx.drawImage(img, 36, 33, 10, 14, x, skyHeight+(tileSize*4), tileSize, tileSize);
        ctx.drawImage(img, 36, 33, 10, 14, x, skyHeight+(tileSize*5), tileSize, tileSize);
        ctx.drawImage(img, 36, 36, 10, 14, x, skyHeight+(tileSize*5), tileSize, tileSize);
        ctx.drawImage(img, 36, 33, 10, 14, x, skyHeight+(tileSize*6), tileSize, tileSize);
        ctx.drawImage(img, 36, 36, 10, 14, x, skyHeight+(tileSize*6), tileSize, tileSize);
        ctx.drawImage(img, 54, 33, 10, 14, x, skyHeight+(tileSize*7), tileSize, tileSize);
        ctx.drawImage(img, 54, 33, 10, 14, x, skyHeight+(tileSize*8), tileSize, tileSize);
        ctx.drawImage(img, 54, 36, 10, 14, x, skyHeight+(tileSize*8), tileSize, tileSize);
        ctx.drawImage(img, 54, 33, 10, 14, x, skyHeight+(tileSize*9), tileSize, tileSize);
        ctx.drawImage(img, 54, 36, 10, 14, x, skyHeight+(tileSize*9), tileSize, tileSize);
        ctx.drawImage(img, 0, 0, 13, 15, x, skyHeight+(tileSize*10), tileSize, tileSize);
        //rotate image for dirt layers
        ctx.save();
        ctx.translate(x, skyHeight + (tileSize * 11) + tileSize);
        ctx.scale(1, -1);
        ctx.drawImage(img, 18, 1, 9, 14, 0, 0, tileSize, tileSize);
        ctx.restore();
        ctx.drawImage(img, 18, 1, 9, 14 , x, skyHeight + (tileSize * 12), tileSize, tileSize);
    }
}

img2.onload = function() {
    // Start animation loop
    function animateCharacter() {
        // Update position (move right)
        charX += 2;
        if (charX > canvas.width) charX = -32; // Loop back
        
        // Update frame for animation (assuming 4 frames horizontally)
        frame = (frame + 1) % 4;
        
        // Redraw background and character
        drawBackground();
        ctx.drawImage(img2, frame * 32, 0, 32, 32, charX, charY, 32, 32);
        
        // Continue animation
        requestAnimationFrame(animateCharacter);
    }
    
    animateCharacter();
};


img.onload = function() {
    drawBackground();
};