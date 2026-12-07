const boutonTheme = document.getElementById("btn-theme");

// Quand on clique : on ajoute ou on enlève la classe "sombre"
boutonTheme.addEventListener("click", function () {
    document.body.classList.toggle("sombre");

    if (document.body.classList.contains("sombre")) {
        localStorage.setItem("theme", "sombre");
    } else {
        localStorage.setItem("theme", "clair");
    }
});

// Au chargement : on retrouve le choix précédent
if (localStorage.getItem("theme") === "sombre") {
    document.body.classList.add("sombre");
}
