import React, {useEffect, useState} from "react";
import Modules, {LevelObj, Module, Status} from "./LevelListItem";
import GLeader from "./GLeaderboard";

var x: LevelObj = {
    id: 1,
    status: 0,
    tries: 5,
    name: 'test'
};


var mod1: Module = {
    id: 1,
    status: Status.Solved,
    description: "Einfache SQL-Abfragen",
    levels: [x],
}



export default function Home() {
    const [modules, setModules] = useState<Module[]>([mod1, mod1])


    useEffect(() => {
        const fetchModules = async () => {
            try {
                const response = await fetch("/api/modules", {
                        method: 'GET',
                    }
                );
                if (!response.ok) {
                    throw new Error("Failed to fetch level");
                }
                const data: Module[] = await response.json();
                setModules(data);
            } catch (error) {
                console.error("Error fetching levels:", error);
            }
        };
        fetchModules();
    }, []);
    return (
        <div className={"rows"}>
            <div className={"Levelansicht"}>
                <h1>
                    Levelansicht
                </h1>
                <ul className={"list"}>
                    {modules.map ((m) => <Modules m={m}/>
                    )}
                </ul>
            </div>
            <div className={"global-leaderboard"}>
            <h1>
                    Global Leaderboard
                </h1>
                <GLeader/>
            </div>
        </div>
    );
}