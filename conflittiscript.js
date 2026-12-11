
var dati = [];
var grafico;

function caricaDati() {

    var xhr = new XMLHttpRequest();

    xhr.open("GET", "conflittistatistiche.json", true);

    xhr.onreadystatechange = function() {

        if (xhr.readyState == 4 && xhr.status == 200) {

            var risposta = JSON.parse(xhr.responseText);

            dati = risposta.statistiche;

            aggiorna();

        }

    };

    xhr.send();

}

function aggiorna() {

    var paese = document.getElementById("paese").value;
    var categoria = document.getElementById("categoria").value;
    var target = document.getElementById("target").value;
    var indicatore = document.getElementById("indicatore").value;

    var filtrati = [];

    dati.forEach(function(elemento) {

        if ((paese == "Tutti" || elemento.paese == paese) &&
            (categoria == "Tutte" || elemento.categoria == categoria) &&
            (target == "Tutti" || elemento.target == target)) {

            filtrati.push(elemento);

        }

    });

    mostraTabella(filtrati);

    mostraGrafico(filtrati, indicatore);

    calcolaResiduo(filtrati);

}

function mostraTabella(lista) {

    var tabella = document.getElementById("risultati");

    tabella.innerHTML = "";

    if (lista.length == 0) {

        tabella.innerHTML = "<tr><td colspan='8'>Nessun dato trovato</td></tr>";

    } else {

        lista.forEach(function(elemento) {

            var riga = "<tr>";

            riga += "<td>" + elemento.paese + "</td>";
            riga += "<td>" + elemento.anno + "</td>";
            riga += "<td>" + elemento.categoria + "</td>";
            riga += "<td>" + elemento.target + "</td>";
            riga += "<td>" + elemento.stipendioNetto + " €</td>";
            riga += "<td>" + elemento.spesaAlimentare + " €</td>";
            riga += "<td>" + elemento.affitto + " €</td>";
            riga += "<td>" + elemento.trasporti + " €</td>";

            riga += "</tr>";

            tabella.innerHTML += riga;

        });

    }

}

function mostraGrafico(lista, indicatore) {

    var nomi = [];
    var valori = [];

    lista.forEach(function(elemento) {

        nomi.push(elemento.paese + " " + elemento.anno);

        valori.push(elemento[indicatore]);

    });

    if (grafico != null) {

        grafico.destroy();

    }

    var ctx = document.getElementById("grafico");

    grafico = new Chart(ctx, {

        type: "bar",

        data: {

            labels: nomi,

            datasets: [{

                label: indicatore,

                data: valori,

                backgroundColor: "steelblue"

            }]

        },

        options: {

            responsive: true,

            scales: {

                y: {

                    beginAtZero: true

                }

            }

        }

    });

}

function calcolaResiduo(lista) {

    var risultato = document.getElementById("residuo");

    risultato.innerHTML = "";

    if (lista.length == 0) {

        risultato.innerHTML = "Nessun dato disponibile";

    } else {

        lista.forEach(function(elemento) {

            var residuo = elemento.stipendioNetto -
                          elemento.spesaAlimentare -
                          elemento.affitto -
                          elemento.trasporti;

            risultato.innerHTML += elemento.paese + " " +
                                   elemento.anno + ": " +
                                   residuo + " €<br>";

        });

    }

}

caricaDati();
