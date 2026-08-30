const API_KEY = "AQ.Ab8RN6LmPPQlMv7sRl9YGLYV_69w8iKfzfmVRRfgPv-oUMwFOg";

 const API_URL =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent";
    
const input = document.getElementById("input");
const output = document.getElementById("output");
const error = document.getElementById("error");
const loading = document.getElementById("loading");
const generateButton = document.getElementById("generate");

let currentFeature = "ask";


// Feature select
function selectFeature(feature) {

    currentFeature = feature;

    input.value = "";
    output.textContent = "Your response will appear here...";
    error.textContent = "";

    if (feature === "ask") {
        document.getElementById("title").textContent =
            "Ask Me Anything";

        input.placeholder =
            "Example: What is JavaScript?";
    }

    if (feature === "summary") {
        document.getElementById("title").textContent =
            "Quick Summarizer";

        input.placeholder =
            "Paste your text here...";
    }

    if (feature === "ideas") {
        document.getElementById("title").textContent =
            "Idea Spark";

        input.placeholder =
            "Example: JavaScript project ideas";
    }

    if (feature === "definition") {
        document.getElementById("title").textContent =
            "Definition Finder";

        input.placeholder =
            "Example: API";
    }
}


// Create prompt
function createPrompt(text) {

    if (currentFeature === "ask") {
        return `Answer this question simply:

${text}`;
    }

    if (currentFeature === "summary") {
        return `Summarize this text:

${text}`;
    }

    if (currentFeature === "ideas") {
        return `Give me 5 creative ideas about:

${text}`;
    }

    if (currentFeature === "definition") {
        return `Explain this term simply and give an example:

${text}`;
    }
}


// Generate
async function generateContent() {

    const text = input.value.trim();

    if (!text) {
        error.textContent = "Please enter something.";
        return;
    }

    error.textContent = "";
    loading.textContent = "⏳ Gemini is thinking...";
    output.textContent = "";
    generateButton.disabled = true;

    const prompt = createPrompt(text);

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": API_KEY
            },

            body: JSON.stringify({

                contents: [
                    {
                        parts: [
                            {
                                text: prompt
                            }
                        ]
                    }
                ]

            })

        });


        const data = await response.json();

        console.log("Status:", response.status);
        console.log("Response:", data);


        if (!response.ok) {

            throw new Error(
                data?.error?.message ||
                "Gemini API request failed"
            );

        }


        const answer =
            data?.candidates?.[0]?.content?.parts?.[0]?.text;


        if (!answer) {

            throw new Error(
                "Gemini returned an empty response."
            );

        }


        output.textContent = answer;


    } catch (err) {

        console.error("ERROR:", err);

        error.textContent =
            "Error: " + err.message;

    }


    loading.textContent = "";
    generateButton.disabled = false;
}