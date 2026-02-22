import React, {useState, useEffect} from 'react';
import CodeMirror from '@uiw/react-codemirror';
import {sql} from '@codemirror/lang-sql';
// import { okaidia } from '@uiw/codemirror-theme-okaidia';
// import { tokyoNightDay, tokyoNightDayInit } from '@uiw/codemirror-theme-tokyo-night-day'
import {githubLight, githubLightInit, githubDark, githubDarkInit} from '@uiw/codemirror-theme-github';

import {SQLRes} from "./SQLRes";
import {Message, useToaster} from "rsuite";

export const fetchSQL = async (v: string, setVariable) => {
    try {
        console.log(v)
        v = v.replace(/\n/g, " ");
        console.log(v)
        const response = await fetch("/api/exec?sql=" + v);
        if (!response.ok) {
            throw new Error("Failed to fetch level");
        }
        const data = await response.json();
        setVariable(data);
        // console.log(data);
        return data
    } catch (error) {
        console.error("Error fetching level:", error);
    }
};

const updateUserdata = async (v: string, correct: boolean, id: number) => {
    try {
        const response = await fetch('/api/updateUser', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({v:v, correct:correct, id:id}),
        });
        if (!response.ok) {
            throw new Error("Failed to fetch level");
        }
    } catch (error) {
        console.error("Error updating user:", error);
    }
}



const customTables = ['pflegepersonal', 'stationen', 'zimmer', 'patienten', 'stationspersonal', 'arzt', 'behandeln'];
const customColumns = {
    pflegepersonal: ['persNr', 'qualifikationen'],
    stationen: ['stationenNr', 'name'],
    zimmer: ['zimmerNr', 'anzahlBetten', 'station'],
    patienten: ['patientenNr', 'name', 'krankenblatt', 'liegtAuf'],
    stationspersonal: ['persNr', 'name', 'telNummer', 'zimmerNummer', 'stationNummer'],
    arzt: ['persNr', 'rang', 'fachgebiet'],
    behandeln: ['arzt', 'patient'],
};

const customSchema = {};
customTables.forEach(table => {
    customSchema[table] = customColumns[table].map(column => ({ label: column }));
});


const SQLEditor = ({sol, value, setValue, solved, setSolved, viewRes, setViewRes, sqlres, setSqlres, sqlexpected, setSqlexpected, id= -1}) => {
    // console.log("child rerender: ", id)
    const toaster = useToaster();
    const onChange = React.useCallback((val, viewUpdate) => {
        setValue(val);
    }, []);


    let correct = false

    async function handleSubmit() {
        await fetchSQL(value, setSqlres)
            .then(r => fetchSQL(sol, setSqlexpected)
                .then(t => {
                    if (r != t) {
                        correct = false
                        toaster.push(
                            (
                                <Message showIcon type={"error"} closable>
                                    Die Antwort ist leider falsch. Probiere es nocheinmal
                                </Message>
                            ),
                            {placement: 'topCenter', duration: 2000, }
                        )
                        // alert("Die Antwort ist falsch! Probiere es nocheinmal")
                    } else {
                        correct = true
                        toaster.push(
                            (
                                <Message showIcon type={"success"} closable>
                                    Die Antwort ist richtig
                                </Message>
                            ),
                            {placement: 'topCenter', duration: 2000, }
                        )
                        // alert("Die Antwort ist richtig!");
                    }
                    setSolved(correct)
                    setViewRes(true)
                }));

        if (id != -1 ) {
            await updateUserdata(value, correct, id)
        }
    }


    return (
        <div className={"sql-code"}>
            <CodeMirror className={"editor"} value={value} height="200px" theme={githubLight} extensions={[sql({ schema: customSchema })]}
                        onChange={onChange}/>
            <div className={"button"}>
                <button onClick={handleSubmit}>Abschicken</button>
            </div>
        </div>
    );
}

export default SQLEditor;