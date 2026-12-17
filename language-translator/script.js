async function translateText() {

    const inputText = document.getElementById("inputText").value;

    const sourceLanguage = document.getElementById("sourceLanguage").value;

    const targetLanguage = document.getElementById("targetLanguage").value;

    const outputText = document.getElementById("outputText");

    const status = document.getElementById("status");

    if (inputText.trim() === "") {
        status.innerText = "Please enter some text!";
        return;
    }

    if (sourceLanguage === targetLanguage) {
        status.innerText = "Please select two different languages.";
        return;
    }

    if (new TextEncoder().encode(inputText).length > 500) {
        status.innerText = "Please enter shorter text (maximum 500 bytes).";
        return;
    }

    status.innerText = "Translating...";

    outputText.value = "";

    const url = "https://api.mymemory.translated.net/get?q="
        + encodeURIComponent(inputText)
        + "&langpair=" + sourceLanguage + "|" + targetLanguage;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Network error");
        }

        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error(data.responseDetails || "Translation failed");
        }

        outputText.value = data.responseData.translatedText;

        status.innerText = "Translation completed successfully!";

    } catch (error) {

        status.innerText = "Translation failed. Please try again.";

        console.error(error);
    }
}


function copyText() {

    const outputText = document.getElementById("outputText");

    if (outputText.value.trim() === "") {
        document.getElementById("status").innerText =
            "There is no translation to copy!";
        return;
    }

    navigator.clipboard.writeText(outputText.value)
        .then(() => {
            document.getElementById("status").innerText =
                "Translation copied!";
        })
        .catch(() => {
            document.getElementById("status").innerText =
                "Copy failed. Please try again.";
        });
}