/**
 * Node modulok betöltése
 */
const express = require('express')
const fs = require('fs')
const path = require('path');
const Service = require('./Service')

/**
 * Server beállitások.
 */

const app = express()
const PORT = 8000
app.use(express.static(__dirname+'/public'))
app.use(express.json())

/**
 * 
 * @param {api} api  Mentés
 * @param {json}    json Az adatok json formátumban.
 * 
 * Az api az adatok mentésének az irányitásáért felel.
 * Az adatokat elmenti és továbküldi a Service osztálynak.
 * 
 * @return {strin} siker, sikertelen visszaküldése. Státuszkódokkal.
 * 
 */

app.post('/save', (req, res) =>{
    const siker = "Adatok mentése sikeres!"
    const sikertelen = "Adatok mentése sikertelen!"
    let kapott = req.body

    // továbbitás az osztálynak.

    let valasz = Service.save(kapott)

    // eredmény vizsgálata, visszaküldés.

    if(valasz === true){
        res.status(200).send(siker)
    }else{
        res.status(500).send(sikertelen)
    }
})

/**
 * 
 * @param {api} api /adatok
 * 
 * Az api lekéri az összes adatot a JSON fájlból. és visszaküldi.
 * 
 * @return {Array, json} Egy tömb aminek json elemei vannak.
 * 
 */

app.get('/adatok', async (req, res) => {
    try {

        // adatok lekérése.

        const data = await Service.readJsonFile()
        res.status(200).send(data);
    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error');
    }
})

/**
 * 
 * @param   {api} api /drop
 * 
 * Az api a versenyző törléséért felelős.
 * 
 */

app.post('/drop', (req,res) => {

    // változók létrehozása.

    let siker = {valasz: "A versenyző törlése sikeres!"}
    let sikertelen = {valasz: "A versenyző törlése sikertelen!"}
    let servererror = {valasz: "Iternal server error!"}
    let data = req.body
    let id = parseInt(data.id)
    let torles = Service.deleteversenyo(id)

    // válasz vizsgálat és küldés

    if(torles === true){
        res.status(200).send(siker)
    }else if(torles === false){
        res.status(404).send(sikertelen)
    }else{
        res.status(500).send(servererror)
    }
    
  })

/**
 * 
 * @param   {api}     api       /csoport
 * @param   {json}    kap       A szükséges adatot tartalmazza.
 * 
 * Az api a megadott súlycsoportra szűr. Majd egy többen visszaküldi. Számolja a Best és a Score értékeket.
 * 
 * @return  {Array, json}       Egy töb json elemkkel.
 */

let rendez = true

app.post('/csoport', async (req,res) =>{

    // adatok
    let kap = req.body
    
    // szűrés

    let csoportadatok = await Service.csoportadatok(kap["csoport"])

    // visszaküldés frontendre.

    if(csoportadatok.length > 0){
        res.status(200).send(csoportadatok)
    }else{
        res.status(200).send([])
    }
})
/**
 * 
 *  @param  {api}    api    /update
 *  @param  {json}   kap    A updatehez szükséges adatokat tartalmazza.
 * 
 * Az api a táblázatba beirt számot beirja a JSON fájlban lévő hejére majd visszaküldi az updatelt listát.
 * 
 * @return {Array, JSON}    Tömb json elemkkel.
 * 
 */
app.post('/update', async (req, res) => {

    // szükséges adatok
    let siker = {valasz: "Az adat mentése sikeres volt!"}
    let sikertelen = {valasz: "Az adat mentése sikertelen volt!"}
    let kap = req.body

    // update-ra küldés.

    let update = await Service.updategyakorlat(kap)
    
    // visszaküldés frontendre.

    if(update){
        res.status(200).send(siker)
    }else{
        res.status(500).send(sikertelen)
    }
})

app.post('/nezettabla', async(req, res) => {
    let kap = req.body
    
    let csoportadatok = await Service.csoportadatok(kap["csoport"])

    if(csoportadatok.length > 0){
        res.status(200).send(csoportadatok)
    }else{
        res.status(200).send([])
    }
})

app.post('/rendez', async(req, res) =>{
    let siker = {valasz: "A rendezes sikeres"}
    let sikertelen = {valasz: "Az adat mentése sikertelen volt!"}
    let kap = req.body

    let jsonRendezes = await Service.rendezJson()   
    
    if(jsonRendezes){
        res.status(200).send(siker)
    }else{
        res.status(500).send(sikertelen)
    }
})

/**
 * Servert inditás és portja.
 */

app.listen(PORT,()=>{
    console.log('A server fut a 8000-es porton.')
})