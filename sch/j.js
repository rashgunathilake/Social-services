{/* <input type="file" id="mainImageInput" accept="image/*">
<input type="file" id="logoInput" accept="image/*">
<canvas id="canvas"></canvas>
<button id="downloadBtn">Download Watermarked Image</button>

<script> */}
document.getElementById('mainImageInput').addEventListener('change', handleImage, false);
document.getElementById('logoInput').addEventListener('change', handleLogo, false);

let mainImg, logoImg;

function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    mainImg = new Image();
    mainImg.onload = drawWatermark;
    mainImg.src = URL.createObjectURL(file);
}

function handleLogo(e) {
    const file = e.target.files[0];
    if (!file) return;
    logoImg = new Image();
    logoImg.onload = drawWatermark;
    logoImg.src = URL.createObjectURL(file);
}

function drawWatermark() {
    if (!mainImg || !logoImg) return;

    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = mainImg.width;
    canvas.height = mainImg.height;

    // Draw main image
    ctx.drawImage(mainImg, 0, 0, canvas.width, canvas.height);

    // Watermark bar dimensions
    const barHeight = Math.floor(canvas.height * 0.13);
    ctx.save();
    ctx.globalAlpha = 0.7; // semi-transparent
    ctx.fillStyle = "#222"; // dark background
    ctx.fillRect(0, canvas.height - barHeight, canvas.width, barHeight);
    ctx.restore();

    // Draw logo on left
    const logoSize = barHeight - 20;
    ctx.drawImage(logoImg, 15, canvas.height - barHeight + 10, logoSize, logoSize);

    // Add text
    ctx.font = "bold 20px Arial";
    ctx.fillStyle = "#fff";
    ctx.fillText("MEDIA UNIT", 100, canvas.height - barHeight + 30);

    ctx.font = "16px Arial";
    ctx.fillText("KU/WELLAWA CENTRAL COLLEGE", 100, canvas.height - barHeight + 60);

    ctx.font = "bold 28px Arial";
    ctx.fillText("2026", canvas.width - 100, canvas.height - barHeight + 50);

    ctx.font = "12px Arial";
    ctx.fillStyle = "#ccc";
    ctx.fillText("© 2026 Wellawa Central College. All rights reserved.", 100, canvas.height - 15);

    // You can add more logos or badges on the right similarly

    // Download button
    document.getElementById('downloadBtn').onclick = function() {
        const link = document.createElement('a');
        link.download = 'watermarked-image.png';
        link.href = canvas.toDataURL();
        link.click();
    };
}

