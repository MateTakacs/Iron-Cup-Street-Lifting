function fullscreen(){
    var elem = document.documentElement;
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.mozRequestFullScreen) { // Firefox támogatás
            elem.mozRequestFullScreen();
        } else if (elem.webkitRequestFullscreen) { // Chrome, Safari és Opera támogatás
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) { // IE/Edge támogatás
            elem.msRequestFullscreen();
        }
}

/**
 * 
 * Kattintásokor megnyitja a versenyző regisztrálása részt.
 * 
 */

function regisztralas(){
    document.getElementById('OLDAL1').style.display='none'
    document.getElementById('OLDAL2').style.display = 'block'
    document.getElementById('OLDAL3').style.display='none'
    document.getElementById('OLDAL4').style.display='none'
    document.getElementById('OLDAL5').style.display='none'

}

/**
 * 
 * Kattintáskor bezárja az oldalakat akárhonnan lépünk is vissza és frissitti(reload) az oldalt.
 * 
 */

function back(){
    document.getElementById('OLDAL1').style.display='block'
    document.getElementById('OLDAL2').style.display = 'none'
    document.getElementById('OLDAL3').style.display='none'
    document.getElementById('OLDAL4').style.display='none'
    document.getElementById('OLDAL5').style.display='none'
}

/**
 * 
 * Kattintáskor megnyitja a Verseny ablakot.
 *  
 */

async function verseny(){
    let muvelet = {muvelet: "rendez"}
    let kuld = JSON.stringify(muvelet)
    fetch('/rendez', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Content-Length': kuld.length
        },
        body: kuld
        }).then(response => response.text()).then((data) => {
            console.log("kesz a rendezes")
        })
    
    document.getElementById('OLDAL1').style.display='none'
    document.getElementById('OLDAL2').style.display = 'none'
    document.getElementById('OLDAL3').style.display='none'
    document.getElementById('OLDAL4').style.display = 'block'
}

/**
 * 
 * @param   {string}    dateString   Dátum string formátumban.
 * @return  {int}       age          Dátumra kiszámolva a versenyző életkora.      
 */

function getAge(dateString) {

    // Az adott dátumot úgy kell megadni, hogy a "-" karaktereket a split metódus használatával eltávolítjuk

    let birthday = new Date(dateString.split("-").join("/"))

    // Az aktuális dátumot lekérjük

    let today = new Date()

    // Az életkor kiszámítása

    let age = today.getFullYear() - birthday.getFullYear()

    // Ha a születési év után még nem volt az év vége, akkor a kor kisebb lesz egyel

    if (birthday.getMonth() > today.getMonth() || (birthday.getMonth() === today.getMonth() && birthday.getDate() > today.getDate())) {
        age--;
    }

    // Az életkor visszaadása

    return age;
}

/**
 * 
 *  Kattintás eseményre elmenti változókba a beirt adatokat. 
 * 
 */
function save(){

    let ido = new Date  // dátum objektum                                                    
    let id = ido.getTime()  // jelenlegi igő lekérés
    let nev =  document.getElementById('nev').value // versenyző neve
    let szuldatum = document.getElementById('szuldatum').value  // versenyző születési dátuma
    let kor = getAge(szuldatum) // Kor kiszámitás
    let nem = document.getElementById('nem').value  // versenyző neme
    let email = document.getElementById('email').value  // versenyző email cime
    let lakcim = document.getElementById('lakcim').value    // versenyző lakcime
    let polom = document.getElementById('polom').value  // versenyző polomérerte
    let testsuly = document.getElementById('testsuly').value    // versenyző testsulya
    let sulycsoport = document.getElementById('sulycsoport').value  // versenyző súlycsoportja
    let tolodzkodas1 = document.getElementById('tolodzkodas').value // veresnyző tolodzkodása 1
    let huzodzkodas1 = document.getElementById('huzodzkodas').value // versenyző huzódzkodása 1
    let guggolas1 = document.getElementById('guggolas').value   // versenyző guggolása 1
    let tolodzkodas2 = ""   // versenyző tolodzkodása 2 ismeretlen
    let huzodzkodas2 = ""   // versenyző huzódzkodása 2 ismeretlen
    let guggolas2 = ""  // versenyző guggolása 2 ismeretlen
    let tolodzkodas3 = "" // versenyző tolodzkodása 3 ismeretlen
    let huzodzkodas3 = "" // versenyző huzódzkodása 3 ismeretlen
    let guggolas3 = "" // versenyző guggolása 3 ismeretlen
    let besthuz = 0     // legnagyobb huzás
    let besttol = 0     // legnagyobb tolás
    let bestgug = 0     // legnagyobb gugolás
    let scoretol = 0    // tolodzkodás pontszám
    let scorehuz = 0    // huzodzkodás pontszám 
    let scoregug = 0    // guggolás pontszám
    let score = 0   // teljes pontszám
    let lyukmagassag = document.getElementById('lyukmagassag').value // versenyző lyukmagassága.
    let jone = false //Versenyző sora a nézettáblában szinessel.
    let jone2 = false //Versenyző aki következőre jön szinnel.
    let total = 0 // Totál a három fogásnem legnagyobb értékének azaz a Best-nek az összege.
    // json objektum létrehozás

   let  bejovo = {
        id:             id,
        nev:            nev,
        szuldatum:      szuldatum,
        kor:            kor,
        nem:            nem,
        email:          email,
        lakcim:         lakcim,
        polom:          polom,
        testsuly:       testsuly,
        sulycsoport:    sulycsoport,
        tolodzkodas1:    tolodzkodas1,
        huzodzkodas1:    huzodzkodas1,
        guggolas1:       guggolas1,
        tolodzkodas2:    tolodzkodas2,
        huzodzkodas2:    huzodzkodas2,
        guggolas2:       guggolas2,
        tolodzkodas3:    tolodzkodas3,
        huzodzkodas3:    huzodzkodas3,
        guggolas3:       guggolas3,
        besttol:         besthuz,
        besthuz:         besttol,
        bestgug:         bestgug,
        scorehuz:        scorehuz,
        scoretol:        scoretol,
        scoregug:        scoregug,
        score:           score,
        lyukmagassag:    lyukmagassag,
        jone:            jone,
        jone2:           jone2,
        total:           total
   }

   // adatok elkészitése küldésre

   let adatok = JSON.stringify(bejovo)
   
   /**
    * 
    *   @param {api}    save    /save api hivás
    *   @return {json}  data    Szervertől kapott válasz json formátumban.
    * 
    *   A save api felküldi a versenyzők adatait a szerverre és elmenti őket.
    *   Majd visszatért és kiiratja, hogy sikerült-e vagy nem. 
    * 
    */

   fetch('/save', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': adatok.length
    },
    body: adatok
    }).then(response => response.text()).then((data) => {
        let valasz = data
        document.getElementById('valasz').innerHTML = valasz
        setTimeout(() =>{
            document.getElementById('valasz').innerHTML = ''
            document.getElementById('nev').value = ''
            document.getElementById('email').value = ''
            document.getElementById('lakcim').value = ''
            document.getElementById('testsuly').value = ''
            document.getElementById('tolodzkodas').value = ''
            document.getElementById('huzodzkodas').value = ''
            document.getElementById('guggolas').value = ''
            document.getElementById('lyukmagassag').value = ''
        },3000)
        
    })

}

/**
 * 
 * Kattintásra megnyitódik a lista ablak ahol a versenyzők vannak felsorolva súlycsoport szerint.
 * 
 */
function lista(){

    /**
     * 
     *  @param {api}    adatok  /adatok
     * 
     *  Lekéri a versenyzőket az adatbázisból majd kiiratja őket egy táblázatba a súlycsoport alapján.
     * 
     */

    fetch('/adatok')
    .then(response => response.json()).then(data => { 
        let valasz = data
        let sor = ""
        document.getElementById('ferfi66kg').innerHTML = ''
        document.getElementById('ferfi74kg').innerHTML = ''
        document.getElementById('ferfi83kg').innerHTML = ''
        document.getElementById('ferfi93kg').innerHTML = ''
        document.getElementById('ferfi105kg').innerHTML = ''
        document.getElementById('noi57kg').innerHTML = ''
        document.getElementById('noi63kg').innerHTML = ''
        document.getElementById('noi69kg').innerHTML = ''
        document.getElementById('noi76kg').innerHTML = ''
        document.getElementById('noi84kg').innerHTML = ''
        
        if(valasz.length != undefined){
            document.getElementById('OLDAL1').style.display='none'
            document.getElementById('OLDAL2').style.display = 'none'
            document.getElementById('OLDAL3').style.display='block'
            for (let i = 0; i < valasz.length; i++){
                if(valasz[i]["nem"]=== "ferfi" && valasz[i]["sulycsoport"] === "ferfi66kg"){
                    sor += `<tr><td>${valasz[i]["id"]}</td><td>${valasz[i]["nev"]}</td><td>${valasz[i]["kor"]}</td><td>${valasz[i]["nem"]}</td><td>${valasz[i]["email"]}</td><td>${valasz[i]["lakcim"]}</td><td>${valasz[i]["polom"]}</td><td>${valasz[i]["testsuly"]}</td><td>${valasz[i]["huzodzkodas1"]}</td><td>${valasz[i]["tolodzkodas1"]}</td><td>${valasz[i]["guggolas1"]}</td><td>${valasz[i]["lyukmagassag"]}</td><td><span onclick="drop(event)" class="material-symbols-outlined">delete</span></td></tr>`
                    document.getElementById('ferfi66kg').innerHTML += sor
                    sor = ''
                }else if(valasz[i]["nem"]=== "ferfi" && valasz[i]["sulycsoport"] === "ferfi74kg"){
                    sor += `<tr><td>${valasz[i]["id"]}</td><td>${valasz[i]["nev"]}</td><td>${valasz[i]["kor"]}</td><td>${valasz[i]["nem"]}</td><td>${valasz[i]["email"]}</td><td>${valasz[i]["lakcim"]}</td><td>${valasz[i]["polom"]}</td><td>${valasz[i]["testsuly"]}</td><td>${valasz[i]["huzodzkodas1"]}</td><td>${valasz[i]["tolodzkodas1"]}</td><td>${valasz[i]["guggolas1"]}</td><td>${valasz[i]["lyukmagassag"]}</td><td><span onclick="drop(event)" class="material-symbols-outlined">delete</span></td></tr>`
                    document.getElementById('ferfi74kg').innerHTML += sor
                    sor = ''
                }else if(valasz[i]["nem"]=== "ferfi" && valasz[i]["sulycsoport"] === "ferfi83kg"){
                    sor += `<tr><td>${valasz[i]["id"]}</td><td>${valasz[i]["nev"]}</td><td>${valasz[i]["kor"]}</td><td>${valasz[i]["nem"]}</td><td>${valasz[i]["email"]}</td><td>${valasz[i]["lakcim"]}</td><td>${valasz[i]["polom"]}</td><td>${valasz[i]["testsuly"]}</td><td>${valasz[i]["huzodzkodas1"]}</td><td>${valasz[i]["tolodzkodas1"]}</td><td>${valasz[i]["guggolas1"]}</td><td>${valasz[i]["lyukmagassag"]}</td><td><span onclick="drop(event)" class="material-symbols-outlined">delete</span></td></tr>`
                    document.getElementById('ferfi83kg').innerHTML += sor
                    sor = ''
                }else if(valasz[i]["nem"]=== "ferfi" && valasz[i]["sulycsoport"] === "ferfi93kg"){
                    sor += `<tr><td>${valasz[i]["id"]}</td><td>${valasz[i]["nev"]}</td><td>${valasz[i]["kor"]}</td><td>${valasz[i]["nem"]}</td><td>${valasz[i]["email"]}</td><td>${valasz[i]["lakcim"]}</td><td>${valasz[i]["polom"]}</td><td>${valasz[i]["testsuly"]}</td><td>${valasz[i]["huzodzkodas1"]}</td><td>${valasz[i]["tolodzkodas1"]}</td><td>${valasz[i]["guggolas1"]}</td><td>${valasz[i]["lyukmagassag"]}</td><td><span onclick="drop(event)" class="material-symbols-outlined">delete</span></td></tr>`
                    document.getElementById('ferfi93kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "ferfi" && valasz[i]["sulycsoport"] === "ferfi105kg"){
                    sor += `<tr><td>${valasz[i]["id"]}</td><td>${valasz[i]["nev"]}</td><td>${valasz[i]["kor"]}</td><td>${valasz[i]["nem"]}</td><td>${valasz[i]["email"]}</td><td>${valasz[i]["lakcim"]}</td><td>${valasz[i]["polom"]}</td><td>${valasz[i]["testsuly"]}</td><td>${valasz[i]["huzodzkodas1"]}</td><td>${valasz[i]["tolodzkodas1"]}</td><td>${valasz[i]["guggolas1"]}</td><td>${valasz[i]["lyukmagassag"]}</td><td><span onclick="drop(event)" class="material-symbols-outlined">delete</span></td></tr>`
                    document.getElementById('ferfi105kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "no" && valasz[i]["sulycsoport"] === "noi57kg"){
                    sor += `<tr><td>${valasz[i]["id"]}</td><td>${valasz[i]["nev"]}</td><td>${valasz[i]["kor"]}</td><td>${valasz[i]["nem"]}</td><td>${valasz[i]["email"]}</td><td>${valasz[i]["lakcim"]}</td><td>${valasz[i]["polom"]}</td><td>${valasz[i]["testsuly"]}</td><td>${valasz[i]["huzodzkodas1"]}</td><td>${valasz[i]["tolodzkodas1"]}</td><td>${valasz[i]["guggolas1"]}</td><td>${valasz[i]["lyukmagassag"]}</td><td><span onclick="drop(event)" class="material-symbols-outlined">delete</span></td></tr>`
                    document.getElementById('noi57kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "no" && valasz[i]["sulycsoport"] === "noi63kg"){
                    sor += `<tr><td>${valasz[i]["id"]}</td><td>${valasz[i]["nev"]}</td><td>${valasz[i]["kor"]}</td><td>${valasz[i]["nem"]}</td><td>${valasz[i]["email"]}</td><td>${valasz[i]["lakcim"]}</td><td>${valasz[i]["polom"]}</td><td>${valasz[i]["testsuly"]}</td><td>${valasz[i]["huzodzkodas1"]}</td><td>${valasz[i]["tolodzkodas1"]}</td><td>${valasz[i]["guggolas1"]}</td><td>${valasz[i]["lyukmagassag"]}</td><td><span onclick="drop(event)" class="material-symbols-outlined">delete</span></td></tr>`
                    document.getElementById('noi63kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "no" && valasz[i]["sulycsoport"] === "noi69kg"){
                    sor += `<tr><td>${valasz[i]["id"]}</td><td>${valasz[i]["nev"]}</td><td>${valasz[i]["kor"]}</td><td>${valasz[i]["nem"]}</td><td>${valasz[i]["email"]}</td><td>${valasz[i]["lakcim"]}</td><td>${valasz[i]["polom"]}</td><td>${valasz[i]["testsuly"]}</td><td>${valasz[i]["huzodzkodas1"]}</td><td>${valasz[i]["tolodzkodas1"]}</td><td>${valasz[i]["guggolas1"]}</td><td>${valasz[i]["lyukmagassag"]}</td><td><span onclick="drop(event)" class="material-symbols-outlined">delete</span></td></tr>`
                    document.getElementById('noi69kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "no" && valasz[i]["sulycsoport"] === "noi76kg"){
                    sor += `<tr><td>${valasz[i]["id"]}</td><td>${valasz[i]["nev"]}</td><td>${valasz[i]["kor"]}</td><td>${valasz[i]["nem"]}</td><td>${valasz[i]["email"]}</td><td>${valasz[i]["lakcim"]}</td><td>${valasz[i]["polom"]}</td><td>${valasz[i]["testsuly"]}</td><td>${valasz[i]["huzodzkodas1"]}</td><td>${valasz[i]["tolodzkodas1"]}</td><td>${valasz[i]["guggolas1"]}</td><td>${valasz[i]["lyukmagassag"]}</td><td><span onclick="drop(event)" class="material-symbols-outlined">delete</span></td></tr>`
                    document.getElementById('noi76kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "no" && valasz[i]["sulycsoport"] === "noi84kg"){
                    sor += `<tr><td>${valasz[i]["id"]}</td><td>${valasz[i]["nev"]}</td><td>${valasz[i]["kor"]}</td><td>${valasz[i]["nem"]}</td><td>${valasz[i]["email"]}</td><td>${valasz[i]["lakcim"]}</td><td>${valasz[i]["polom"]}</td><td>${valasz[i]["testsuly"]}</td><td>${valasz[i]["huzodzkodas1"]}</td><td>${valasz[i]["tolodzkodas1"]}</td><td>${valasz[i]["guggolas1"]}</td><td>${valasz[i]["lyukmagassag"]}</td><td><span onclick="drop(event)" class="material-symbols-outlined">delete</span></td></tr>`
                    document.getElementById('noi84kg').innerHTML += sor
                    sor = ''   
                }
            }
        }else{
            if (confirm(valasz.valasz + ". Üres listanézethez kattintson az ok gombra. Folytatáshoz kattintson a mégse gombra.")) {

                // Ha a felhasználó OK-ra kattintott, akkor ez a kód fut le

                document.getElementById('OLDAL1').style.display='none'
                document.getElementById('OLDAL2').style.display = 'none'
                document.getElementById('OLDAL3').style.display='block'
              } else {

                // Ha a felhasználó Mégse-re kattintott, akkor ez a kód fut le

                back()
              }
        }
    })
}

/**
 * 
 * @param {object} event    Event értékeit tartalmazza (kattevent) 
 * 
 *  Katintáskor begyöjti a szükséges adatokat és felküldi a szerverre ami kitörli a versenyzőt és visszaküldi, hogy sikeres-e vagy nem.
 *  A list aujrahivódik, hogy frissüljön a kép.
 */

function drop(event){

    // alert a figyelmeztetésre

    if(confirm('Biztos törölni szeretnéd ez a versenyzőt?')){
        if (event.target.className === 'material-symbols-outlined') {
            let row = event.target.closest('tr')
            let id = row.cells[0].textContent
            let torlesid = JSON.stringify({id: id})

            /**
             * 
             * @param {api}     api         /drop api
             * @param {json}    torlesid    json formátumban a törléshez szükséges adatok.
             * 
             * Az api felküldi az adatokat majd visszatér egy válasszal és ujratölti az oldalt.
             * 
             */

            fetch('/drop', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json; charset=utf-8',
                    'Content-Length': torlesid.length
                },
                body: torlesid
            }).then(response => {
                let statuscode = response.status

                // sikeres törlés
    
                if(statuscode === 200){
                    alert('A törlés sikeres volt!')
                    lista()
                
                // sikertelen törlés

                }else if(statuscode === 404){
                    alert('A keresett adat nem található.')

                // sikertelen törlés 
                }else{
                    alert('Iternal server error!')
                }
                return response.text();
            }).then((data) => {
    
            })
        }
    }
}

/**
 * 
 * @param {objek} event tartalmazza a onchange event adatait.
 * 
 * A fügvény az onchange esemény lefutásakor beszedi az adatokat és eltárolja. Majd felküldi a szerverre.
 * Eredmény után táblázatba irás.
 *  
 */

function szambeir(event){

    // adatok

    let gyak = event.target.id
    let oszlop = event.target.closest('tr')
    let id = oszlop.cells[2].textContent
    let hely = id+gyak
    let szam = event.target.value
    
    // küldés json kialakitása

    let kuld = JSON.stringify({id: id, szam: szam, gyak: gyak})
    
    /**
     * 
     * @param {api}     api     /update api
     * @param {json}    kuld   updatehez szükséges adatok.
     * 
     * A táblázatba beirt adatokat küldi fel és irja bele a Json fájlba majd kiiratja a kész json fájlt.
     * Táblázat ujrahivása, hogy látszódjon a változás.
     * 
     */

    fetch('/update', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Content-Length': kuld
        },
        body: kuld
    }).then(response => response.json()).then((data) => {
        let kap = data["valasz"]
        document.getElementById('szvalasz').innerHTML = kap
        document.getElementById(hely).innerHTML = szam
        setTimeout(() =>{
            document.getElementById('szvalasz').innerHTML = ''
        },3000)
        tablatolt(eventertek)

    })


}

/**
 * 
 * @param {*} event Katintás heylének event tulajdonságait kapja meg
 * 
 * A függvény kattintás eseményre visszaad egy beviteli mezőt és ha változik az értéke akkor futtatja a szambeir(event) fügvényt
 * 
 * 
 */

function szambeirhiba(event){

    // hely adatok mentése
    let hely = event.target.id

    // helyek szelektálása
    
    if(hely.includes('huz1')){
        document.getElementById(hely).innerHTML =  '<input id="huzodzkodas1" type="text" onchange="szambeir(event)">'
    }else if(hely.includes('huz2')){
        document.getElementById(hely).innerHTML =  '<input id="huzodzkodas2" type="text" onchange="szambeir(event)">'
    }else if(hely.includes('huz3')){
        document.getElementById(hely).innerHTML =  '<input id="huzodzkodas3" type="text" onchange="szambeir(event)">'
    }else if(hely.includes('gug1')){
        document.getElementById(hely).innerHTML = '<input id="guggolas1" type="text" onchange="szambeir(event)">'
    }else if(hely.includes('gug2')){
        document.getElementById(hely).innerHTML = '<input id="guggolas2" type="text" onchange="szambeir(event)">'
    }else if(hely.includes('gug3')){
        document.getElementById(hely).innerHTML = '<input id="guggolas3" type="text" onchange="szambeir(event)">'
    }else if(hely.includes('tol1')){
        document.getElementById(hely).innerHTML = '<input id="tolodzkodas1" type="text" onchange="szambeir(event)">'
    }else if(hely.includes('tol2')){
        document.getElementById(hely).innerHTML = '<input id="tolodzkodas2" type="text" onchange="szambeir(event)">'
    }else if(hely.includes('tol3')){
        document.getElementById(hely).innerHTML = '<input id="tolodzkodas3" type="text" onchange="szambeir(event)">'
    }
    else{
        console.log('Javítás')
    }
    
}
// event értéke mentés

let eventertek = null

/**
 * 
 * @param {object} event    Event értékeit tartalmazza. 
 * 
 * A versenyző rész táblázat nézeteit tölti be és az egész kezelőfelületet.
 * 
 */
let rendez = true
function tablatolt(event){

    eventertek = event
  

    // adatok tárolása

    let csoport = event.target.value
    let kuld = JSON.stringify({"csoport": csoport})

    /**
     * 
     * @param   {api}   api /csoport api a sulycsoportokra.
     * @param   {json}  kuld json formátumban a szükséges adatok.
     * @return  {json}  data AZ eredmény.
     * 
     */

    fetch('/csoport', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Content-Length': kuld
        },
        body: kuld
    }).then(response => response.json()).then((data) => {
        document.getElementById('vrversenyzok').innerHTML = ''
        content = ''
        let kapott = data
        if(kapott.length > 0){
            content = `<table>
                        <thead>
                            <tr>
                                <th>Rangsor</th>
                                <th>Név</th>
                                <th>Id</th>
                                <th>Testsúly</th>
                                <th>Húzódzkodás1</th>
                                <th>Húzódzkodás2</th>
                                <th>Húzódzkodás3</th>
                                <th>BestPull</th>
                                <th>ScorePull</th>
                                <th>Tolódzkodás1</th>
                                <th>Tolódzkodás2</th>
                                <th>Tolódzkodás3</th>
                                <th>BestDip</th>
                                <th>ScoreDip</th>
                                <th>Guggolás1</th>
                                <th>Guggolás2</th>
                                <th>Guggolás3</th>
                                <th>BestSquat</th>
                                <th>ScoreSquat</th>
                                <th>Score</th>
                                <th>Villa magasság</th>
                            </tr>
                        </thead>
                        <tbody>`
            for(let i = 0; i < kapott.length; i++) {
                content += `
                            <tr>
                            <td id="${kapott[i]["id"]}rang">${i+1}</td>
                            <td id="${kapott[i]["id"]}nev">${kapott[i]["nev"]}</td>
                            <td id="${kapott[i]["id"]}id">${kapott[i]["id"]}</td>
                            <td id="${kapott[i]["id"]}testsuly">${kapott[i]["testsuly"]}</td>

                            <td id="${kapott[i]["id"]}huzodzkodas1">${kapott[i]["huzodzkodas1"] === "" ? '<input id="huzodzkodas1" type="text" onchange="szambeir(event)">' : `<div id="${'huz1'+kapott[i]["id"]}" onclick="szambeirhiba(event)">${kapott[i]["huzodzkodas1"]}</div>`}</td>
                            <td id="${kapott[i]["id"]}huzodzkodas2">${kapott[i]["huzodzkodas2"] === "" ? '<input id="huzodzkodas2" type="text" onchange="szambeir(event)">' : `<div id="${'huz2'+kapott[i]["id"]}" onclick="szambeirhiba(event)">${kapott[i]["huzodzkodas2"]}</div>`}</td>
                            <td id="${kapott[i]["id"]}huzodzkodas3">${kapott[i]["huzodzkodas3"] === "" ? '<input id="huzodzkodas3" type="text" onchange="szambeir(event)">' : `<div id="${'huz3'+kapott[i]["id"]}" onclick="szambeirhiba(event)">${kapott[i]["huzodzkodas3"]}</div>`}</td>
                            <td id="${kapott[i]["id"]}besthuz">${kapott[i]["besthuz"]}</td>
                            <td id="${kapott[i]["id"]}scorehuz">${kapott[i]["scorehuz"]}</td>

                            <td id="${kapott[i]["id"]}tolodzkodas1">${kapott[i]["tolodzkodas1"] === "" ? '<input id="tolodzkodas1" type="text" onchange="szambeir(event)">' : `<div id="${'tol1'+kapott[i]["id"]}" onclick="szambeirhiba(event)">${kapott[i]["tolodzkodas1"]}</div>`}</td>
                            <td id="${kapott[i]["id"]}tolodzkodas2">${kapott[i]["tolodzkodas2"] === "" ? '<input id="tolodzkodas2" type="text" onchange="szambeir(event)">' : `<div id="${'tol2'+kapott[i]["id"]}" onclick="szambeirhiba(event)">${kapott[i]["tolodzkodas2"]}</div>`}</td>
                            <td id="${kapott[i]["id"]}tolodzkodas3">${kapott[i]["tolodzkodas3"] === "" ? '<input id="tolodzkodas3" type="text" onchange="szambeir(event)">' : `<div id="${'tol3'+kapott[i]["id"]}" onclick="szambeirhiba(event)">${kapott[i]["tolodzkodas3"]}</div>`}</td>
                            <td id="${kapott[i]["id"]}besttol">${kapott[i]["besttol"]}</td>
                            <td id="${kapott[i]["id"]}scoretol">${kapott[i]["scoretol"]}</td>

                            <td id="${kapott[i]["id"]}guggolas1">${kapott[i]["guggolas1"] === "" ? '<input id="guggolas1" type="text" onchange="szambeir(event)">' : `<div id="${'gug1'+kapott[i]["id"]}" onclick="szambeirhiba(event)">${kapott[i]["guggolas1"]}</div>`}</td>
                            <td id="${kapott[i]["id"]}guggolas2">${kapott[i]["guggolas2"] === "" ? '<input id="guggolas2" type="text" onchange="szambeir(event)">' : `<div id="${'gug2'+kapott[i]["id"]}" onclick="szambeirhiba(event)">${kapott[i]["guggolas2"]}</div>`}</td>
                            <td id="${kapott[i]["id"]}guggolas3">${kapott[i]["guggolas3"] === "" ? '<input id="guggolas3" type="text" onchange="szambeir(event)">' :  `<div id="${'gug3'+kapott[i]["id"]}" onclick="szambeirhiba(event)">${kapott[i]["guggolas3"]}</div>`}</td>
                            <td id="${kapott[i]["id"]}bestgug">${kapott[i]["bestgug"]}</td>
                            <td id="${kapott[i]["id"]}scoregug">${kapott[i]["scoregug"]}</td>
                            <td id="${kapott[i]["id"]}score">${kapott[i]["score"]}</td>
                            <td id="${kapott[i]["id"]}score">${kapott[i]["lyukmagassag"]}</td>
                            </tr>`
            }
            content += `</tbody></table>`
            document.getElementById('vrversenyzok').innerHTML += content
        }
            if(kapott.length > 0){
                if (csoport === "ferfi66kg"){
                    document.getElementById('f66').style.display = "block"
                    document.getElementById('f74').style.display = "none"
                    document.getElementById('f83').style.display = "none"
                    document.getElementById('f93').style.display = "none"
                    document.getElementById('f105').style.display = "none"
                    document.getElementById('n57').style.display = "none"
                    document.getElementById('n63').style.display = "none"
                    document.getElementById('n69').style.display = "none"
                    document.getElementById('n76').style.display = "none"
                    document.getElementById('n84').style.display = "none"
                }else if (csoport === "ferfi74kg"){
                    document.getElementById('f66').style.display = "none"
                    document.getElementById('f74').style.display = "block"
                    document.getElementById('f83').style.display = "none"
                    document.getElementById('f93').style.display = "none"
                    document.getElementById('f105').style.display = "none"
                    document.getElementById('n57').style.display = "none"
                    document.getElementById('n63').style.display = "none"
                    document.getElementById('n69').style.display = "none"
                    document.getElementById('n76').style.display = "none"
                    document.getElementById('n84').style.display = "none"
                }else if (csoport === "ferfi83kg"){
                    document.getElementById('f66').style.display = "none"
                    document.getElementById('f74').style.display = "none"
                    document.getElementById('f83').style.display = "block"
                    document.getElementById('f93').style.display = "none"
                    document.getElementById('f105').style.display = "none"
                    document.getElementById('n57').style.display = "none"
                    document.getElementById('n63').style.display = "none"
                    document.getElementById('n69').style.display = "none"
                    document.getElementById('n76').style.display = "none"
                    document.getElementById('n84').style.display = "none"
                }else if (csoport === "ferfi93kg"){
                    document.getElementById('f66').style.display = "none"
                    document.getElementById('f74').style.display = "none"
                    document.getElementById('f83').style.display = "none"
                    document.getElementById('f93').style.display = "block"
                    document.getElementById('f105').style.display = "none"
                    document.getElementById('n57').style.display = "none"
                    document.getElementById('n63').style.display = "none"
                    document.getElementById('n69').style.display = "none"
                    document.getElementById('n76').style.display = "none"
                    document.getElementById('n84').style.display = "none"
                }else if (csoport === "ferfi105kg"){
                    document.getElementById('f66').style.display = "none"
                    document.getElementById('f74').style.display = "none"
                    document.getElementById('f83').style.display = "none"
                    document.getElementById('f93').style.display = "none"
                    document.getElementById('f105').style.display = "block"
                    document.getElementById('n57').style.display = "none"
                    document.getElementById('n63').style.display = "none"
                    document.getElementById('n69').style.display = "none"
                    document.getElementById('n76').style.display = "none"
                    document.getElementById('n84').style.display = "none"
                }else if (csoport === "noi57kg"){
                    document.getElementById('f66').style.display = "none"
                    document.getElementById('f74').style.display = "none"
                    document.getElementById('f83').style.display = "none"
                    document.getElementById('f93').style.display = "none"
                    document.getElementById('f105').style.display = "none"
                    document.getElementById('n57').style.display = "block"
                    document.getElementById('n63').style.display = "none"
                    document.getElementById('n69').style.display = "none"
                    document.getElementById('n76').style.display = "none"
                    document.getElementById('n84').style.display = "none"
                }else if (csoport === "noi63kg"){
                    document.getElementById('f66').style.display = "none"
                    document.getElementById('f74').style.display = "none"
                    document.getElementById('f83').style.display = "none"
                    document.getElementById('f93').style.display = "none"
                    document.getElementById('f105').style.display = "none"
                    document.getElementById('n57').style.display = "none"
                    document.getElementById('n63').style.display = "block"
                    document.getElementById('n69').style.display = "none"
                    document.getElementById('n76').style.display = "none"
                    document.getElementById('n84').style.display = "none"
                }else if (csoport === "noi69kg"){
                    document.getElementById('f66').style.display = "none"
                    document.getElementById('f74').style.display = "none"
                    document.getElementById('f83').style.display = "none"
                    document.getElementById('f93').style.display = "none"
                    document.getElementById('f105').style.display = "none"
                    document.getElementById('n57').style.display = "none"
                    document.getElementById('n63').style.display = "none"
                    document.getElementById('n69').style.display = "block"
                    document.getElementById('n76').style.display = "none"
                    document.getElementById('n84').style.display = "none"
                }else if (csoport === "noi76kg"){
                    document.getElementById('f66').style.display = "none"
                    document.getElementById('f74').style.display = "none"
                    document.getElementById('f83').style.display = "none"
                    document.getElementById('f93').style.display = "none"
                    document.getElementById('f105').style.display = "none"
                    document.getElementById('n57').style.display = "none"
                    document.getElementById('n63').style.display = "none"
                    document.getElementById('n69').style.display = "none"
                    document.getElementById('n76').style.display = "block"
                    document.getElementById('n84').style.display = "none"
                }else if (csoport === "noi84kg"){
                    document.getElementById('f66').style.display = "none"
                    document.getElementById('f74').style.display = "none"
                    document.getElementById('f83').style.display = "none"
                    document.getElementById('f93').style.display = "none"
                    document.getElementById('f105').style.display = "none"
                    document.getElementById('n57').style.display = "none"
                    document.getElementById('n63').style.display = "none"
                    document.getElementById('n69').style.display = "none"
                    document.getElementById('n76').style.display = "none"
                    document.getElementById('n84').style.display = "block"
                }
            }else{
                document.getElementById('f66').style.display = "none"
                document.getElementById('f74').style.display = "none"
                document.getElementById('f83').style.display = "none"
                document.getElementById('f93').style.display = "none"
                document.getElementById('f105').style.display = "none"
                document.getElementById('n57').style.display = "none"
                document.getElementById('n63').style.display = "none"
                document.getElementById('n69').style.display = "none"
                document.getElementById('n76').style.display = "none"
                document.getElementById('n84').style.display = "none"
            }
    })
    
}

let windowopen = false


function nezettabla (event){

    if(windowopen) return

    var newWindow = window.open("", "_blank", "width=500,height=500")
    let csoport = event.target.value
    let gyakorlat = event.target.textContent
    let kuld = JSON.stringify({csoport: csoport})
    let intervalid
    let hely
    let szin
    let szinek = {}; // Külső objektum a színek tárolásához
    windowopen = true

   // Az első futás elvégzése azonnal
   fetchDataAndRenderTable();

   // A továbbiakban 10 másodpercenként
   intervalid = setInterval(fetchDataAndRenderTable, 10000);

    function fetchDataAndRenderTable() {

        fetch('/nezettabla', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=utf-8',
                'Content-Length': kuld
            },
            body: kuld
        }).then(response => response.json()).then((data) => {
            let kapott = data            
            if(gyakorlat === "Húzódzkodás"){

                    // Tartalom generálása

                    let content =   `<table id="nezettabla">
                    <thead>
                        <th>Rangsor</th>
                        <th>Név</th>
                        <th>Testsúly</th>
                        <th>Húzódzkodás 1</th>
                        <th>Húzódzkodás 2</th>
                        <th>Húzódzkodás 3</th>
                        <th>BestPull</th>
                        <th>Score</th>
                    </thead>
                    <tbody>`

for(let i = 0; i < kapott.length; i++) {  
    content +=` <tr id="${kapott[i]["id"]}">
                    <td><button class="colorChangeButton" value="${kapott[i]["id"]}">${i+1}</button></td>
                    <td>${kapott[i]["nev"]}</td>
                    <td>${kapott[i]["testsuly"]}</td>
                    <td style="${kapott[i]["huzodzkodas1"] < 0 ? 'color: red;' : ''}">${kapott[i]["huzodzkodas1"]}</td>
                    <td style="${kapott[i]["huzodzkodas2"] < 0 ? 'color: red;' : ''}">${kapott[i]["huzodzkodas2"]}</td>
                    <td style="${kapott[i]["huzodzkodas3"] < 0 ? 'color: red;' : ''}">${kapott[i]["huzodzkodas3"]}</td>
                    <td>${kapott[i]["besthuz"]}</td>
                    <td>${kapott[i]["score"]}</td>
                </tr>`
}
        content += `</tbody>
            </table>`

                // Új ablak tartalmának frissítése
                newWindow.document.open();
                newWindow.document.write(content);
                newWindow.document.close();

                newWindow.document.body.style.backgroundColor = "#051115"
                newWindow.document.body.style.display = "grid"
                newWindow.document.body.style.placeItems = "center"
                let table = newWindow.document.getElementById('nezettabla')
                table.style.backgroundColor = "#0a2329"
                table.style.border = "1px solid #0a2329"
                table.style.color = "#e6f5f9"
                table.style.borderCollapse = "collapse"
                table.style.borderSpacing = "0"
                table.style.width = "100%"
                table.style.height = "70%"
                table.style.cursor = "pointer"
                table.style.textAlign = "center"

                // Az elemek azonosítása az új ablakban
                let buttonElements = newWindow.document.querySelectorAll('.colorChangeButton');

                // Az onclick eseménykezelő hozzáadása az elemekhez
                buttonElements.forEach(button => {
                    button.onclick = function() {
                        hely = button.value;

                        if (!szinek[hely] || szinek[hely] === '#0a2329') {
                            // Ha nincs szín vagy sárga, akkor pirosra állítjuk
                            szin = '#008dd5';
                        } else if (szinek[hely] === '#008dd5') {
                            // Ha a szín piros volt, akkor sárgára változtatjuk
                            szin = '#f18f01';
                        } else{
                            // Ha a szín sárga volt, akkor zöldre változtatjuk
                            szin = '#0a2329';
                        }

                        newWindow.document.getElementById(hely).style.backgroundColor = szin;
                        szinek[hely] = szin; // A szín állapotának frissítése
                    };

                    // Az előző színek ellenőrzése és beállítása
                    if (szinek[button.value]) {
                        newWindow.document.getElementById(button.value).style.backgroundColor = szinek[button.value];
                    }
                });

            }else if(gyakorlat === "Tolódzkodás"){

                // Tartalom generálása

                let content =   `<table id="nezettabla">
                <thead>
                    <th>Rangsor</th>
                    <th>Név</th>
                    <th>Testsúly</th>
                    <th>Tolódzkodás 1</th>
                    <th>Tolódzkodás 2</th>
                    <th>Tolódzkodás 3</th>
                    <th>BestDip</th>
                    <th>Score</th>
                </thead>
                <tbody>`

for(let i = 0; i < kapott.length; i++) {  
content +=` <tr id="${kapott[i]["id"]}">
                <td><button class="colorChangeButton" value="${kapott[i]["id"]}">${i+1}</button></td>
                <td>${kapott[i]["nev"]}</td>
                <td>${kapott[i]["testsuly"]}</td>
                <td style="${kapott[i]["tolodzkodas1"] < 0 ? 'color: red;' : ''}">${kapott[i]["tolodzkodas1"]}</td>
                <td style="${kapott[i]["tolodzkodas2"] < 0 ? 'color: red;' : ''}">${kapott[i]["tolodzkodas2"]}</td>
                <td style="${kapott[i]["tolodzkodas3"] < 0 ? 'color: red;' : ''}">${kapott[i]["tolodzkodas3"]}</td>
                <td>${kapott[i]["besttol"]}</td>
                <td>${kapott[i]["score"]}</td>
            </tr>`
}
    content += `</tbody>
        </table>`

            // Új ablak tartalmának frissítése
            newWindow.document.open();
            newWindow.document.write(content);
            newWindow.document.close();

            newWindow.document.body.style.backgroundColor = "#051115"
            newWindow.document.body.style.display = "grid"
            newWindow.document.body.style.placeItems = "center"
            let table = newWindow.document.getElementById('nezettabla')
            table.style.backgroundColor = "#0a2329"
            table.style.border = "1px solid #0a2329"
            table.style.color = "#e6f5f9"
            table.style.borderCollapse = "collapse"
            table.style.borderSpacing = "0"
            table.style.width = "100%"
            table.style.height = "70%"
            table.style.cursor = "pointer"
            table.style.textAlign = "center"

            // Az elemek azonosítása az új ablakban
            let buttonElements = newWindow.document.querySelectorAll('.colorChangeButton');

            // Az onclick eseménykezelő hozzáadása az elemekhez
            buttonElements.forEach(button => {
                button.onclick = function() {
                    hely = button.value;

                    if (!szinek[hely] || szinek[hely] === '#0a2329') {
                        // Ha nincs szín vagy sárga, akkor pirosra állítjuk
                        szin = '#008dd5';
                    } else if (szinek[hely] === '#008dd5') {
                        // Ha a szín piros volt, akkor sárgára változtatjuk
                        szin = '#f18f01';
                    } else{
                        // Ha a szín sárga volt, akkor zöldre változtatjuk
                        szin = '#0a2329';
                    }

                    newWindow.document.getElementById(hely).style.backgroundColor = szin;
                    szinek[hely] = szin; // A szín állapotának frissítése
                };

                // Az előző színek ellenőrzése és beállítása
                if (szinek[button.value]) {
                    newWindow.document.getElementById(button.value).style.backgroundColor = szinek[button.value];
                }
            });

            }else if(gyakorlat === "Guggolás"){
                
               // Tartalom generálása

               let content =   `<table id="nezettabla">
               <thead>
                   <th>Rangsor</th>
                   <th>Név</th>
                   <th>Testsúly</th>
                   <th>Guggolás 1</th>
                   <th>Guggolás 2</th>
                   <th>Guggolás 3</th>
                   <th>BestSquat</th>
                   <th>Score</th>
               </thead>
               <tbody>`

for(let i = 0; i < kapott.length; i++) {  
content +=` <tr id="${kapott[i]["id"]}">
               <td><button class="colorChangeButton" value="${kapott[i]["id"]}">${i+1}</button></td>
               <td>${kapott[i]["nev"]}</td>
               <td>${kapott[i]["testsuly"]}</td>
               <td style="${kapott[i]["guggolas1"] < 0 ? 'color: red;' : ''}">${kapott[i]["guggolas1"]}</td>
               <td style="${kapott[i]["guggolas2"] < 0 ? 'color: red;' : ''}">${kapott[i]["guggolas2"]}</td>
               <td style="${kapott[i]["guggolas3"] < 0 ? 'color: red;' : ''}">${kapott[i]["guggolas3"]}</td>
               <td>${kapott[i]["bestgug"]}</td>
               <td>${kapott[i]["score"]}</td>
           </tr>`
}
   content += `</tbody>
       </table>`

           // Új ablak tartalmának frissítése
           newWindow.document.open();
           newWindow.document.write(content);
           newWindow.document.close();

           newWindow.document.body.style.backgroundColor = "#051115"
           newWindow.document.body.style.display = "grid"
           newWindow.document.body.style.placeItems = "center"
           let table = newWindow.document.getElementById('nezettabla')
           table.style.backgroundColor = "#0a2329"
           table.style.border = "1px solid #0a2329"
           table.style.color = "#e6f5f9"
           table.style.borderCollapse = "collapse"
           table.style.borderSpacing = "0"
           table.style.width = "100%"
           table.style.height = "70%"
           table.style.cursor = "pointer"
           table.style.textAlign = "center"

           // Az elemek azonosítása az új ablakban
           let buttonElements = newWindow.document.querySelectorAll('.colorChangeButton');

           // Az onclick eseménykezelő hozzáadása az elemekhez
           buttonElements.forEach(button => {
               button.onclick = function() {
                   hely = button.value;

                   if (!szinek[hely] || szinek[hely] === '#0a2329') {
                       // Ha nincs szín vagy sárga, akkor pirosra állítjuk
                       szin = '#008dd5';
                   } else if (szinek[hely] === '#008dd5') {
                       // Ha a szín piros volt, akkor sárgára változtatjuk
                       szin = '#f18f01';
                   } else{
                       // Ha a szín sárga volt, akkor zöldre változtatjuk
                       szin = '#0a2329';
                   }

                   newWindow.document.getElementById(hely).style.backgroundColor = szin;
                   szinek[hely] = szin; // A szín állapotának frissítése
               };

               // Az előző színek ellenőrzése és beállítása
               if (szinek[button.value]) {
                   newWindow.document.getElementById(button.value).style.backgroundColor = szinek[button.value];
               }
           });
            } else {
                alert("Nem sikerült az adatok lekérése")
            }
        })

            // Az ablak állapotának ellenőrzése
            if (newWindow.closed) {
                clearInterval(intervalid) // Az időzítő megszakítása
                windowopen = false // nyitott ablak figyelés
            }
    }
}

function osszesitett(){

    /**
     * 
     *  @param {api}    adatok  /adatok
     * 
     *  Lekéri a versenyzőket az adatbázisból majd kiiratja őket egy táblázatba a súlycsoport alapján.
     * 
     */
    let adat = "osszesitett"
    let kuld = JSON.stringify({csoport: adat})

    fetch('/nezettabla', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Content-Length': kuld
        },
        body: kuld
    }).then(response => response.json()).then((data) => {
        let valasz = data

        valasz.sort((a, b) => {

            if (a.score > b.score) {
                return -1 // "a" előbb kell kerüljön, mint "b"
            }else if (a.score < b.score) {
                return 1 // "b" előbb kell kerüljön, mint "a"
            }else {
                if (a.nev < b.nev) {
                    return -1 // "a" előbb kell kerüljön, mint "b"
                }else if (a.nev > b.nev) {
                    return 1 // "b" előbb kell kerüljön, mint "a"
                }else {
                    return 0 // "a" és "b" sorrendje nem változik
                }
            }
        })

        let sor = ""
        document.getElementById('oferfi66kg').innerHTML = ''
        document.getElementById('oferfi74kg').innerHTML = ''
        document.getElementById('oferfi83kg').innerHTML = ''
        document.getElementById('oferfi93kg').innerHTML = ''
        document.getElementById('oferfi105kg').innerHTML = ''
        document.getElementById('onoi57kg').innerHTML = ''
        document.getElementById('onoi63kg').innerHTML = ''
        document.getElementById('onoi69kg').innerHTML = ''
        document.getElementById('onoi76kg').innerHTML = ''
        document.getElementById('onoi84kg').innerHTML = ''
        
        if(valasz.length != undefined){
            document.getElementById('OLDAL1').style.display='none'
            document.getElementById('OLDAL2').style.display = 'none'
            document.getElementById('OLDAL3').style.display='none'
            document.getElementById('OLDAL4').style.display='none'
            document.getElementById('OLDAL5').style.display='block'
            for (let i = 0; i < valasz.length; i++){
                if(valasz[i]["nem"]=== "ferfi" && valasz[i]["sulycsoport"] === "ferfi66kg"){
                    sor += `<tr><td>${valasz[i]["nev"]}</td><td>${valasz[i]["besthuz"]}</td><td>${valasz[i]["besttol"]}</td><td>${valasz[i]["bestgug"]}</td><td>${valasz[i]["score"]}</td><td>${valasz[i]["total"]}</td></tr>`
                    document.getElementById('oferfi66kg').innerHTML += sor
                    sor = ''
                }else if(valasz[i]["nem"]=== "ferfi" && valasz[i]["sulycsoport"] === "ferfi74kg"){
                    sor += `<tr><td>${valasz[i]["nev"]}</td><td>${valasz[i]["besthuz"]}</td><td>${valasz[i]["besttol"]}</td><td>${valasz[i]["bestgug"]}</td><td>${valasz[i]["score"]}</td><td>${valasz[i]["total"]}</td></tr>`
                    document.getElementById('oferfi74kg').innerHTML += sor
                    sor = ''
                }else if(valasz[i]["nem"]=== "ferfi" && valasz[i]["sulycsoport"] === "ferfi83kg"){
                    sor += `<tr><td>${valasz[i]["nev"]}</td><td>${valasz[i]["besthuz"]}</td><td>${valasz[i]["besttol"]}</td><td>${valasz[i]["bestgug"]}</td><td>${valasz[i]["score"]}</td><td>${valasz[i]["total"]}</td></tr>`
                    document.getElementById('oferfi83kg').innerHTML += sor
                    sor = ''
                }else if(valasz[i]["nem"]=== "ferfi" && valasz[i]["sulycsoport"] === "ferfi93kg"){
                    sor += `<tr><td>${valasz[i]["nev"]}</td><td>${valasz[i]["besthuz"]}</td><td>${valasz[i]["besttol"]}</td><td>${valasz[i]["bestgug"]}</td><td>${valasz[i]["score"]}</td><td>${valasz[i]["total"]}</td></tr>`
                    document.getElementById('oferfi93kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "ferfi" && valasz[i]["sulycsoport"] === "ferfi105kg"){
                    sor += `<tr><td>${valasz[i]["nev"]}</td><td>${valasz[i]["besthuz"]}</td><td>${valasz[i]["besttol"]}</td><td>${valasz[i]["bestgug"]}</td><td>${valasz[i]["score"]}</td><td>${valasz[i]["total"]}</td></tr>`
                    document.getElementById('oferfi105kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "no" && valasz[i]["sulycsoport"] === "noi57kg"){
                    sor += `<tr><td>${valasz[i]["nev"]}</td><td>${valasz[i]["besthuz"]}</td><td>${valasz[i]["besttol"]}</td><td>${valasz[i]["bestgug"]}</td><td>${valasz[i]["score"]}</td><td>${valasz[i]["total"]}</td></tr>`
                    document.getElementById('onoi57kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "no" && valasz[i]["sulycsoport"] === "noi63kg"){
                    sor += `<tr><td>${valasz[i]["nev"]}</td><td>${valasz[i]["besthuz"]}</td><td>${valasz[i]["besttol"]}</td><td>${valasz[i]["bestgug"]}</td><td>${valasz[i]["score"]}</td><td>${valasz[i]["total"]}</td></tr>`
                    document.getElementById('onoi63kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "no" && valasz[i]["sulycsoport"] === "noi69kg"){
                    sor += `<tr><td>${valasz[i]["nev"]}</td><td>${valasz[i]["besthuz"]}</td><td>${valasz[i]["besttol"]}</td><td>${valasz[i]["bestgug"]}</td><td>${valasz[i]["score"]}</td><td>${valasz[i]["total"]}</td></tr>`
                    document.getElementById('onoi69kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "no" && valasz[i]["sulycsoport"] === "noi76kg"){
                    sor += `<tr><td>${valasz[i]["nev"]}</td><td>${valasz[i]["besthuz"]}</td><td>${valasz[i]["besttol"]}</td><td>${valasz[i]["bestgug"]}</td><td>${valasz[i]["score"]}</td><td>${valasz[i]["total"]}</td></tr>`
                    document.getElementById('onoi76kg').innerHTML += sor
                    sor = ''   
                }else if(valasz[i]["nem"]=== "no" && valasz[i]["sulycsoport"] === "noi84kg"){
                    sor += `<tr><td>${valasz[i]["nev"]}</td><td>${valasz[i]["besthuz"]}</td><td>${valasz[i]["besttol"]}</td><td>${valasz[i]["bestgug"]}</td><td>${valasz[i]["score"]}</td><td>${valasz[i]["total"]}</td></tr>`
                    document.getElementById('onoi84kg').innerHTML += sor
                    sor = ''   
                }
            }
        }else{
            if (confirm(valasz.valasz + ". Üres listanézethez kattintson az ok gombra. Folytatáshoz kattintson a mégse gombra.")) {

                // Ha a felhasználó OK-ra kattintott, akkor ez a kód fut le

                document.getElementById('OLDAL1').style.display='none'
                document.getElementById('OLDAL2').style.display = 'none'
                document.getElementById('OLDAL3').style.display='block'
              } else {

                // Ha a felhasználó Mégse-re kattintott, akkor ez a kód fut le

                back()
              }
        }
    })

}

