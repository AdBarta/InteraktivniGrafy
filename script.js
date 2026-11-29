const graf = document.getElementById('PrvniGraf');

main(1, 0, 0);

async function nactiData() {
  try {
    let datasetData = await fetch('Data.csv');

    let textData = await datasetData.text();   

    let radkyData = textData.split('\n');

    let prvniRadek = radkyData[0].split(';');

    let pocetBunek = prvniRadek.length;

    let seznam = [];

    for (let i = 3; i < radkyData.length; i++){

        let bunky_radek = radkyData[i].split(';');

        for (let d = 1; d < pocetBunek; d++){
            let bunka = bunky_radek[d];
            if (bunka == "" || bunka == "null"){
                bunky_radek[d] = "null";
            } else{
                if (isNaN(bunka)){
                    try {
                        let rozdeleno = bunka.split(',');
                        bunky_radek[d] = Number(rozdeleno[0]);
                    } catch(chyba){
                        continue;
                    }
                } else{
                    bunky_radek[d] = Number(bunka);
                }
                
            }
        }
        seznam.push(bunky_radek);
    }

    main(2, seznam, prvniRadek);

  } catch (chyba) {
    console.error("Při stahování nebo zpracování nastala chyba:", chyba);
  }
}

async function vytvorGraf(typ, labelY, labelData, dataX){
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

async function vytvorObjekty(){

}

function main(cast, data1, data2){
    if (cast == 1){
        nactiData();
    }
    else if (cast == 2){
        let seznam = data1; // [][]
        let prvniRadek = data2; // []

        console.log(seznam[8]);
        prumer_za_den(seznam);
        
    } else if (cast == 3){
        let prumery = data1;
        let datumy = data2;
        console.log("Průměry: " + prumery);
        console.log("Datumy: " + datumy);   
        vytvorGraf('line', datumy , "Průměrné zpoždění na den v minutách", prumery)
    }
}

// Další funkce
function prumer(radek){
    let celkem = 0;
    let pocetHodnot = 0;
    for (let i = 1; i < radek.length; i++){
        let cislo = radek[i];

        if (!(cislo == "null")){
            celkem = celkem + radek[i];
            pocetHodnot = pocetHodnot + 1;
        }

    }
    let vysledek = Math.round(celkem / pocetHodnot);
    return vysledek;                                                                              
}

async function prumer_za_den(seznam){
    let prumery = [];
    let datumy = nahrajDatumy(seznam);
    for (let i = 3; i < seznam.length; i++){
        prumery.push(prumer(seznam[i]));
    }
    main(3, prumery, datumy);
}

function nahrajDatumy(seznam){
    let datumy = [];
    for (let i = 3; i < seznam.length; i++){
        datumy.push(seznam[i][0]);
    }
    return datumy;
}