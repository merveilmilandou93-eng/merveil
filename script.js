
function verifierResultat() {
    let examen = document.getElementById("examen").value;
    let matricule = document.getElementById("matricule").value;
    let resultat = document.getElementById("resultat");

    let base = [
        { matricule: "BG2024001", examen: "BAC Général", nom: "Milandou", prenom: "Merveil", statut: "ADMIS" },
        { matricule: "BT2024002", examen: "BAC Technique", nom: "Nkolo", prenom: "Junior", statut: "AJOURNÉ" },
        { matricule: "BP2024003", examen: "BEPC", nom: "Mabiala", prenom: "Sarah", statut: "ADMIS" }
    ];

    let r = base.find(e => e.matricule === matricule && e.examen === examen);

    if (r) {
        resultat.innerHTML = `
            Nom : ${r.nom}<br>
            Prénom : ${r.prenom}<br>
            Examen : ${r.examen}<br>
            Résultat : ${r.statut}
        `;
    } else {
        resultat.innerHTML = "❌ Aucun résultat trouvé";
    }
}

function imprimer() {
    window.print();
}
let resultats = [
    {
        matricule: "BG2024001",
        examen: "BAC Général",
        nom: "Milandou",
        prenom: "Merveil",
        statut: "ADMIS"
    },
    {
        matricule: "BT2024002",
        examen: "BAC Technique",
        nom: "Nkolo",
        prenom: "Junior",
        statut: "AJOURNÉ"
    },
    {
        matricule: "BP2024003",
        examen: "BEPC",
        nom: "Mabiala",
        prenom: "Sarah",
        statut: "ADMIS"
    },
    {
        matricule: "CP2024004",
        examen: "CEPE",
        nom: "Okemba",
        prenom: "David",
        statut: "ADMIS"
    }
];
