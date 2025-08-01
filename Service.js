const fs = require('fs')

module.exports = class Service{

    static save(x){
        let adatok = x
        let versenyzok = fs.readFileSync('./versenyzok.json', 'utf-8')
        let ujsor

        
        if(versenyzok.trim() === ''){
            ujsor = `[${JSON.stringify(adatok)}]`;
        }else{
            ujsor = `${versenyzok.slice(0, -1)},${JSON.stringify(adatok)}]`;
        }
       
        try{
            fs.promises.writeFile('./versenyzok.json', ujsor)
            return true
        }catch(error){
            return false
        }
    }
    static writeJsonFile(tomb){
        let siker = false
        try{
            fs.writeFileSync('versenyzok.json', JSON.stringify(tomb))
        } catch (err) {
            console.error(err)
            siker = false
        }
        siker = true

        if(siker){
            return true
        }else{
            return false
        }
    }

    static readJsonFile() {
        return new Promise((resolve, reject) => {
          fs.readFile('./versenyzok.json', 'utf8', (err, data) => {
            if (err) {
              reject(err)
            } else {
                if(data.length>0){
                    resolve(JSON.parse(data))
                }else{
                    resolve( {valasz: "A lista üres"})
                }
            }   
          })
        })
      }

      static async rendezJson() {
        try {
            // Olvasd be a JSON fájlt
            let rendezetlenJson = await this.readJsonFile();
    
            // Rendezd huzodzkodas1 mező alapján
            rendezetlenJson.sort((a, b) => a.huzodzkodas1 - b.huzodzkodas1);
    
            // Írd vissza a rendezett JSON-t a fájlba
            let ir = await this.writeJsonFile(rendezetlenJson);
            return ir ? true : false;
        } catch (error) {
            console.error(error);
            return false;
        }
    }
    
    
    static deleteversenyo(id){
        let Id = id
        let talalt = false
        let jsonData = fs.readFileSync('versenyzok.json')

        let versenyzok = JSON.parse(jsonData)

        // Már megtalálja törölni kell és frissitteni a listát.

        for (let i = 0; i < versenyzok.length; i++) {
            if(versenyzok[i].id === Id){
                versenyzok.splice(i, 1);
                if(versenyzok.length === 0){
                    try{
                        fs.writeFileSync('versenyzok.json', '')
                    } catch (err) {
                        console.error(err)
                    }
                    talalt = true
                }else{
                    try{
                        fs.writeFileSync('versenyzok.json', JSON.stringify(versenyzok))
                    } catch (err) {
                        console.error(err)
                    }
                    talalt = true
                }
            }
        }

        if(talalt === true){
            return true
        }else{
            return false
        }

    }
    
    static async csoportadatok(csoportadat){
        let sulycsoport = csoportadat
        let csoportadatok = []
        let osszesadat = await Service.readJsonFile()

        for (let i = 0; i < osszesadat.length; i++){
            if(osszesadat[i]["sulycsoport"] === sulycsoport){
                csoportadatok.push(osszesadat[i])
            }
        }
        let best_score = await this.best_score(csoportadatok)

        if(sulycsoport === "osszesitett"){
            for (let i = 0; i < osszesadat.length; i++){
                csoportadatok.push(osszesadat[i])
            }
            let best_scoreo = await this.best_score(csoportadatok)
            return best_scoreo
        }

        return best_score
        
    }

    static async updategyakorlat(kap){
        let osszesadat = await Service.readJsonFile()
        let id = parseInt(kap["id"])
        let szam = parseFloat(kap["szam"])
        let gyak = kap["gyak"]

        for(let i = 0; i < osszesadat.length; i++){
            
            if(osszesadat[i]["id"] === id){
                osszesadat[i][gyak] = szam
            }
        }

        let iras = await Service.writeJsonFile(osszesadat)

        if(iras){
            return true
        }else{
            return false
        }
    }

    static async best_score(osszesadat) { 
        let kapott = osszesadat
        let tolszorzo = 1.25
        let huzszorzo = 1.5

        for(let i = 0; i < kapott.length; i++){
            let besttol = 0
            let scoretol = 0
            let besthuz = 0
            let scorehuz = 0
            let bestgug = 0
            let scoregug = 0
            let total = 0
            let score = 0
            let adatoktol = [   parseFloat(kapott[i]["tolodzkodas1"]),
                                parseFloat(kapott[i]["tolodzkodas2"]),
                                parseFloat(kapott[i]["tolodzkodas3"]),
                            ]
            let adatokhuz = [
                                parseFloat(kapott[i]["huzodzkodas1"]),
                                parseFloat(kapott[i]["huzodzkodas2"]),
                                parseFloat(kapott[i]["huzodzkodas3"]),
                            ]
            let adatokgug = [   
                                parseFloat(kapott[i]["guggolas1"]),
                                parseFloat(kapott[i]["guggolas2"]),
                                parseFloat(kapott[i]["guggolas3"])
                            ]
        for (let y = 0; y < adatoktol.length; y++) {
            if(adatoktol[y] != "" && adatoktol[y] != NaN){
                if(adatoktol[y] > besttol){
                    besttol = adatoktol[y]
                    scoretol = besttol * tolszorzo
                }
            }
        }
        kapott[i]["besttol"] = besttol
        kapott[i]["scoretol"] = scoretol
        kapott[i]["total"] = besttol
        for (let y = 0; y < adatokhuz.length; y++) {
            if(adatokhuz[y] != "" && adatokhuz[y] != NaN){
                if(adatokhuz[y] > besthuz){
                    besthuz = adatokhuz[y]
                    scorehuz = besthuz * huzszorzo
                }
            }
        }
        kapott[i]["besthuz"] = besthuz
        kapott[i]["scorehuz"] = scorehuz
        kapott[i]["total"] = kapott[i]["total"] + besthuz
        for (let y = 0; y < adatokgug.length; y++) {
            if(adatokgug[y] != "" && adatokgug[y] != NaN){
                if(adatokgug[y] > bestgug){
                    bestgug = adatokgug[y]
                    scoregug = bestgug
                    total = total + bestgug
                }
            }
        }
        kapott[i]["bestgug"] = bestgug
        kapott[i]["scoregug"] = scoregug
        kapott[i]["score"] = scoretol + scorehuz + scoregug
        kapott[i]["total"] = kapott[i]["total"] + bestgug
    }

       
        return kapott
    }
}
