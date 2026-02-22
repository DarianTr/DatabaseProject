import React, { useState, useEffect, ChangeEvent } from 'react';
import SQLEditor, {fetchSQL} from "./SQLEditor";
import Collapsible from "./Collapsible";
import {SQLRes} from "./SQLRes";
import LLeader from "./LLeaderboard";
import { useSearchParams } from 'react-router-dom';
import Database from "./SidebarDatabase";
import { Message, useToaster, ButtonToolbar, SelectPicker, Button } from 'rsuite';


interface Level {
    id: number;
    solution_query: string;
    solved: boolean;
    description: string;
    module: number;
    name: string;
    tries_needed: number;
    last_input: string;
}

interface LevelInfo {
    done: boolean;
    next_level: number;
}


function Level() {
    const [level, setLevel] = useState<Level | null>(null);
    const [next, setNext] = useState<number>();
    const [solved, setSolved] = useState(false)
    const [currentQueryParameters, setSearchParams] = useSearchParams();
    const params = new URLSearchParams(location.search);
    const [levelID, setLevelID] = useState(params.get("levelID"))
    const [value, setValue] = React.useState('asdfds');
    // const levelID = params.get("levelID");
    const [solved2, setSolved2] = useState(false)
    const [sqlres, setSqlres] = useState();
    const [sqlexpected, setSqlexpected] = useState();




    useEffect(() => {
        const fetchLevel = async () => {
            try {
                const response = await fetch("/api/level", {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ levelID }),
                    }
                );
                if (!response.ok) {
                    throw new Error("Failed to fetch level");
                }
                const data = await response.json();
                setLevel(data);
            } catch (error) {
                console.error("Error fetching level:", error);
            }
            setSolved2(false)
        };

        const getLevelInformation = async () => {
            try {
                const response = await fetch("/api/levelinfo", {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ levelID }),
                    }
                );
                if (!response.ok) {
                    throw new Error("Failed to get level information");
                }
                const data: LevelInfo = await response.json()
                setNext(data.next_level)
                setSolved(data.done)
            } catch (error) {
                console.error("Error getting level information:", error);

            }
        };

        fetchLevel();
        getLevelInformation();
    }, [levelID]);

    useEffect(() => {
        if (level) {
            setValue(level.last_input);
        }
    }, [level]);

    // useEffect(() => {
    //     if (solved2) {
    //         setSolved(solved2);
    //     }
    // }, [solved2]);

    try {
        if (level.description == "") {
            return <div><h1>Level not found</h1></div>
        }
    } catch {
        return (
            <div></div>
        );
    }

    const getNextLevel= () =>  {
        params.set("levelID", next.toString())
        setSearchParams(params)
        setLevelID(next.toString())
        //push to stack
    }

    // if (value != level.last_input) {
    //     setValue(level.last_input)
    // }

    // useEffect(() => {
    //     if (level) {
    //         setValue(level.last_input);
    //     }
    // }, [level]);

    // useEffect(() => {
    //     setValue(level.last_input);
    // }, [level]);

    return (
        <div className={"rows"}>
            <Database/>
            <div className="level-container fixedheight">
                <h1>Level {level.name}</h1>
                <div className="description">
                    <p>{level.description}</p>
                </div>
                {/*<p className="status">Bereits geschafft: {solved ? "Ja" : "Nein"}</p>*/}
                {/*<div>*/}
                    <SQLEditor sol={level.solution_query} value={value} setValue={setValue} id={Number(levelID)} viewRes={solved2} setViewRes={setSolved2} solved={solved} setSolved={setSolved}
                    setSqlres={setSqlres} sqlres={sqlres} setSqlexpected={setSqlexpected} sqlexpected={sqlexpected}
                    />
                    { (solved && next != -1) &&
                        <a className={"nextButton"}>
                            <div className={"button nextLevel"}>
                                <button onClick={getNextLevel} >{"Next >"}</button>
                            </div>
                        </a>
                    }
                    {(sqlres && solved2) ?
                        <>
                            <h3>Resultat</h3>
                            <SQLRes text={sqlres}/>
                            <h3>Erwartet</h3>
                            <SQLRes text={sqlexpected}/>
                        </>
                        :
                        <></>
                    }
                {/*</div>*/}
            </div>
            <div className="column fixedheight">
                <h1> Leaderboard </h1>
                <LLeader l={levelID}/>
            </div>
        </div>
    );
}

export default Level;