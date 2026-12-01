const graf = document.getElementById('PrvniGraf');

main(1, 0, 0);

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

        console.log(seznam[8]);
        prumer_za_den(seznam);
    }
}

async function nactiData() {
  try {
    let datasetData = await fetch("Data.csv");
    let textData = await datasetData.text();   

    let radky = textData.split("\n");

    let pocetBunekVRadku = 61;

    let seznam = [];

    let prvniRadek = [];

    for (let i = 0; i < radky.length; i++){

        let bunky_radek = radky[i].split(';');

        for (let d = 1; d < pocetBunekVRadku; d++){
            if (i == 0){
                prvniRadek[d - 1] = bunky_radek[d];
            }
            else if (i == 1){
                i = 3;
            }
            else{

                let bunka = bunky_radek[d];

                if (bunka.includes(",")){
                    let rozdeleno = bunka.split(',');
                    bunky_radek[d] = Number(rozdeleno[0]);
                }
                else if (bunka == "" || bunka == "null"){
                    bunky_radek[d] = "null";
                } 
                else if (!(isNaN(Number(bunka)))){
                    bunky_radek[d] = Number(bunka);
                }
                else{
                    console.error("Hodnota " + bunka + " neodpovídá standardu (). Řádek: " + i+1 + " sloupec: " + d+2);
                }
            }
        }
        if (i >= 3){
            seznam.push(bunky_radek);
        }
    }

    main(4, seznam, prvniRadek);

  } catch (chyba) {
    console.error("Při stahování nebo zpracování nastala chyba:", chyba);
  }
}

async function nactiSpoje(){
    let datasetData = await fetch("Spoje.csv");
    let textData = await datasetData.text();

    let radky = textData.split("\n");

}

function vytvorGraf(typ, labelY, labelData, dataX){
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

function vytvorObjekty(){
    const spoj = {
        cislo,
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

function prumer_za_den(seznam){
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