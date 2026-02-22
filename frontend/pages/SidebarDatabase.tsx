import React, {useState} from 'react';
import Collapsible from "./Collapsible";
import {SQLRes} from "./SQLRes";
import {fetchSQL} from "./SQLEditor";

const Database = () => {
    const getSQLQuery = (table: string) => {
        // console.log("SELECT * FROM " + table + " LIMIT 10;")
        return "SELECT * FROM " + table + " LIMIT 10;"
    }


    const [pflege, setPflege] = useState();
    const [arzt, setArzt] = useState();
    const [stationen, setStat] = useState();
    const [zimmer, setZim] = useState();
    const [patienten, setPat] = useState();
    const [statpers, setStatPers] = useState();
    const [behandeln, setBeh] = useState();

    fetchSQL(getSQLQuery("Pflegepersonal"), setPflege)
    fetchSQL(getSQLQuery("Arzt"), setArzt)
    fetchSQL(getSQLQuery("Stationen"), setStat)
    fetchSQL(getSQLQuery("Zimmer"), setZim)
    fetchSQL(getSQLQuery("Patienten"), setPat)
    fetchSQL(getSQLQuery("Stationspersonal"), setStatPers)
    fetchSQL(getSQLQuery("Behandeln"), setBeh)

    return (
        <div className="column fixedheight">
            <h1> Datenbank </h1>
            <Collapsible title={"Pflegepersonal"} Component={<SQLRes text={pflege}/>}/>
            <Collapsible title={"Arzt"} Component={<SQLRes text={arzt}/>}/>
            <Collapsible title={"Stationen"} Component={<SQLRes text={stationen}/>}/>
            <Collapsible title={"Zimmer"} Component={<SQLRes text={zimmer}/>}/>
            <Collapsible title={"Patienten"} Component={<SQLRes text={patienten}/>}/>
            <Collapsible title={"Stationspersonal"} Component={<SQLRes text={statpers}/>}/>
            <Collapsible title={"Behandeln"} Component={<SQLRes text={behandeln}/>}/>

        </div>
    );
};

export default React.memo(Database);
