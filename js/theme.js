// Thème sombre : garder le choix sur toutes les pages
if (localStorage.getItem("theme") == "oui") {
    document.body.classList.add("dark");
}

function changerTheme() {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "oui");
    } else {
        localStorage.setItem("theme", "non");
    }
}
