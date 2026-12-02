
// Get the HTML elements
const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const translateButton = document.getElementById("translateButton");
const clearButton = document.getElementById("clearButton");
const statusMessage = document.getElementById("statusMessage");

// Translate Button
translateButton.addEventListener("click", async function () {

    const text = inputText.value.trim();
    const source = sourceLanguage.value;
    const target = targetLanguage.value;

    // Check if input is empty
    if (text === "") {
        statusMessage.textContent = "Please enter some text.";
        return;
    }

    // Check if both languages are the same
    if (source === target) {
        statusMessage.textContent = "Please select two different languages.";
        return;
    }

    // Check request size
    if (new TextEncoder().encode(text).length > 500) {
        statusMessage.textContent = "Please enter text within the 500-byte limit.";
        return;
    }

    try {
        statusMessage.textContent = "Translating...";
        translateButton.disabled = true;

        // Prepare Google Translation API request
        const url = new URL(
            "https://translate.googleapis.com/translate_a/single"
        );

        url.search = new URLSearchParams({
            client: "gtx",
            sl: source,
            tl: target,
            dt: "t",
            q: text
        });

        // Send translation request
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Translation request failed.");
        }

        // Read translation response
        const data = await response.json();

        const translatedText = data[0]
            .map(item => item[0])
            .join("");

        if (!translatedText) {
            throw new Error("No translation returned.");
        }

        // Display translated text
        outputText.value = translatedText;
        statusMessage.textContent = "Translation completed!";

    } catch (error) {
        statusMessage.textContent = "Something went wrong. Please try again.";
        console.error(error);

    } finally {
        translateButton.disabled = false;
    }
});

// Clear Button
clearButton.addEventListener("click", function () {

    inputText.value = "";
    outputText.value = "";
    statusMessage.textContent = "";

});
