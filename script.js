const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");

const word = document.getElementById("word");
const pronunciation = document.getElementById("pronunciation");
const partOfSpeech = document.getElementById("partOfSpeech");
const definition = document.getElementById("definition");
const example = document.getElementById("example");
const synonyms = document.getElementById("synonyms");
const error = document.getElementById("errorMessage");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const userWord = input.value.trim();

    if (userWord === "") {
        error.textContent = "Please enter a word";
        return;
    }

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${userWord}`)
        .then(res => {
            if (!res.ok) {
                throw new Error("Word not found");
            }
            return res.json();
        })
        .then(data => {
            const info = data[0];
            const meaning = info.meanings[0];
            const def = meaning.definitions[0];

            word.textContent = info.word;
            pronunciation.textContent = info.phonetics[0]?.text || "No pronunciation available";
            partOfSpeech.textContent = meaning.partOfSpeech;
            definition.textContent = def.definition;
            example.textContent = def.example || "No example available";
            synonyms.textContent = def.synonyms?.join(", ") || "No synonyms";

            error.textContent = "";
        })
        .catch(() => {
            error.textContent = "Word not found";
        });
});