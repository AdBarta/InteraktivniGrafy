main(1, 0, 0);
console.log("funguje");

function main(cast, data1, data2){
    if (cast == 1){
        nactiData();
    }
    else if (cast == 2){
        let seznamData = data1; // [][]
        let prvniRadekData = data2; // []

        
    } else if (cast == 3){
        let prumery = data1;
        let datumy = data2;
        console.log("Průměry: " + prumery);
        console.log("Datumy: " + datumy);   
        vytvorGraf("line", datumy , "Průměrné zpoždění na den v minutách", prumery)
    }
    else if (cast == 4){
        let seznam = data1; // [][]
        let prvniRadek = data2; // []

        console.log(seznam[5]);
        prumer_za_den(seznam);
    }
}

async function nactiData() {
  try {
    let datasetData = await fetch("Data.csv");
    let textData = await datasetData.text();   

    let radky = textData.split("\n");

    let seznam = [];

    let prvniRadek = [];

    for (let i = 0; i < radky.length; i++){

        let bunky_radek = radky[i].split(';');

        for (let d = 1; d < bunky_radek.length; d++){

            let bunka = bunky_radek[d];

            if (i == 0){
                prvniRadek[d - 1] = bunky_radek[d];
            }
            else if (i == 1 || i == 2){
                break;
            }
            else if (bunka == "" || bunka == "null"){
            bunky_radek[d] = "null";
            } 
            else if (bunka.includes(",")){
                let rozdeleno = bunka.split(',');
                bunky_radek[d] = Number(rozdeleno[0]);
            }
            else if (!(isNaN(Number(bunka)))){
                bunky_radek[d] = Number(bunka);
            }
            else{
                console.error("Hodnota " + bunka + " neodpovídá standardu (). Řádek: " + (i+1) + " sloupec: " + (d+2));
            }
        }
        if (i >= 3){
            seznam.push(bunky_radek);
        }
    }

    main(4, seznam, prvniRadek);

  } catch (chyba) {
    console.error("Při načítání souboru Data.csv nastala chyba: ", chyba);
  }
}

function vytvorGraf(typ, labelY, labelData, dataX){
    const graf = document.getElementById('PrvniGraf');
    new Chart(graf, {
        type: typ,
        data: {
          labels: labelY,
          datasets: [{
            label: labelData,
            data: dataX,
          }]
        },
    })
}

// Další funkce

function prumer(radek, k){
    let celkem = 0;
    let pocetHodnot = 0;
    for (let i = 1; i < radek.length; i++){
        let cislo = radek[i];

        if (!(cislo == "null")){
            if (k == 44){
                console.log(cislo);
            }
            celkem = celkem + radek[i];
            pocetHodnot = pocetHodnot + 1;
        }

    }
    let vysledek = Math.round(celkem / pocetHodnot);
    return vysledek;                                                                              
}

function prumer_za_den(seznam){
    let prumery = [];
    let datumy = nahrajDatumy(seznam);
    for (let i = 0; i < seznam.length; i++){
        prumery.push(prumer(seznam[i], i));
    }
    main(3, prumery, datumy);
}

function nahrajDatumy(seznam){
    let datumy = [];
    for (let i = 0; i < seznam.length; i++){
        datumy.push(seznam[i][0]);
    }
    return datumy;
}