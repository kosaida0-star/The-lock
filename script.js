// Replace this with your actual Teachable Machine URL
const URL = "https://teachablemachine.withgoogle.com/models/EeMNGgGl6/";

let model, webcam;

async function init() {
    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";
    model = await tmImage.load(modelURL, metadataURL);
    
    webcam = new tmImage.Webcam(300, 300, true); 
    await webcam.setup(); 
    await webcam.play();
    
    document.getElementById("webcam-container").appendChild(webcam.canvas);
    window.requestAnimationFrame(loop);
}

async function loop() {
    webcam.update();
    window.requestAnimationFrame(loop);
}

async function predict() {
    const prediction = await model.predict(webcam.canvas);
    const status = document.getElementById("status-message");

    // Class [1] is 'secret' (second box)
    const secretScore = prediction[1].probability;

    if (secretScore > 0.8) {
        status.style.color = "#00ff00";
        status.innerText = "ACCESS GRANTED. ENTERING...";
        setTimeout(() => {
            window.location.href = "success.html";
        }, 1000);
    } else {
        status.style.color = "#ff0000";
        status.innerText = "ACCESS DENIED. WRONG SIGN.";
    }
}

init();