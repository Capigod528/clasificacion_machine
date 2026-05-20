const fileUpload = document.getElementById('file-upload');
const imagePreview = document.getElementById('image-preview');
const targetSpan = document.getElementById('target-dolphin');
const scoreSpan = document.getElementById('score');
const predictionText = document.getElementById('prediction-text');
const feedbackMsg = document.getElementById('feedback-msg');

let score = 0;
// Lista de clases que entrenaste en Teachable Machine
const dolphins = ["Delfin Rosado", "Orca", "Nariz de Botella"];
let currentTarget = "";

function nextChallenge() {
    currentTarget = dolphins[Math.floor(Math.random() * dolphins.length)];
    targetSpan.innerText = currentTarget;
    feedbackMsg.innerText = "";
    predictionText.innerText = "Esperando muestra...";
}

fileUpload.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 1. Mostrar preview
    const reader = new FileReader();
    reader.onload = async (event) => {
        imagePreview.src = event.target.result;
        
        // Esperar un momento a que la imagen cargue en el DOM
        imagePreview.onload = async () => {
            predictionText.innerText = "Escaneando...";
            
            // 2. Clasificar
            const result = await predictImage(imagePreview);
            
            if (result) {
                const detectedName = result.className;
                predictionText.innerText = `Detectado: ${detectedName}`;

                // 3. Validar
                if (detectedName.toLowerCase() === currentTarget.toLowerCase()) {
                    score += 100;
                    feedbackMsg.innerText = "✅ ¡Excelente investigador! Es el correcto.";
                    feedbackMsg.className = "correct";
                    setTimeout(nextChallenge, 2000);
                } else {
                    feedbackMsg.innerText = "❌ Oh no, ese es otro tipo de delfín. ¡Intenta de nuevo!";
                    feedbackMsg.className = "wrong";
                }
                scoreSpan.innerText = score;
            }
        };
    };
    reader.readAsDataURL(file);
});

// Iniciar
nextChallenge();