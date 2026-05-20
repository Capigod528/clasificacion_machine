const MODEL_URL = "./model/"; // Ruta a tu carpeta model

let model;

async function loadModel() {
    model = await tmImage.load(MODEL_URL + "model.json", MODEL_URL + "metadata.json");
    console.log("Modelo de Delfines Cargado");
}

async function predictImage(imageElement) {
    if (!model) return null;
    const prediction = await model.predict(imageElement);
    
    // Retornamos la predicción con mayor probabilidad
    prediction.sort((a, b) => b.probability - a.probability);
    return prediction[0];
}

loadModel();