import { firebaseApp } from "~firebase";
import { getAI, getGenerativeModel, GoogleAIBackend, VertexAIBackend, ResponseModality } from "firebase/ai";


// Initialize the Gemini Developer API backend service
// const ai = getAI(firebaseApp, { backend: new GoogleAIBackend() });   
const ai = getAI(firebaseApp, { backend: new VertexAIBackend('global') });

const model = getGenerativeModel(ai, {
    model: "gemini-2.5-flash-image-preview",
    // Configure the model to respond with text and images (required)
    generationConfig: {
        responseModalities: [ResponseModality.TEXT, ResponseModality.IMAGE],
    },
});

export const generateImage = async (prompt: string) => {
    // Handle the generated image
    try {
        const response = await model.generateContent(prompt);
        const inlineDataParts = response.response.inlineDataParts();
        let image = null;
        if (inlineDataParts?.[0]) {
            image = inlineDataParts[0].inlineData;
            console.log(image.mimeType, image.data);
        }
        return image;
    } catch (err) {
        console.error('Prompt or candidate was blocked:', err);
        return null;
    }
}