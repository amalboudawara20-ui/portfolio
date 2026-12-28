// Quiz : compter les bonnes réponses
function corriger() {
    var bonnes = [0, 1, 2, 0, 1, 2, 1, 0, 2, 1];
    var note = 0;
    for (var i = 0; i < 10; i++) {
        var choix = document.getElementsByName("q" + (i + 1));
        if (choix[bonnes[i]].checked) {
            note++;
        }
    }
    document.getElementById("resultat").innerHTML = "Note : " + note + " / 10";
}
