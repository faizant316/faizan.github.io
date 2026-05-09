function makeBigger() {
    document.getElementById("myText").style.fontSize = "24pt";
}

function applyFancy() {
    var textarea = document.getElementById("myText");
    textarea.style.fontWeight = "bold";
    textarea.style.color = "blue";
    textarea.style.textDecoration = "underline";
}

function removeFancy() {
    var textarea = document.getElementById("myText");
    textarea.style.fontWeight = "normal";
    textarea.style.color = "";
    textarea.style.textDecoration = "none";
}

function moo() {
    var textarea = document.getElementById("myText");
    var text = textarea.value.toUpperCase();
    var sentences = text.split(".");
    for (var i = 0; i < sentences.length; i++) {
        var sentence = sentences[i].trimEnd();
        if (sentence.length > 0) {
            var words = sentence.split(" ");
            words[words.length - 1] = words[words.length - 1] + "-MOO";
            sentences[i] = words.join(" ");
        }
    }
    textarea.value = sentences.join(".");
}
