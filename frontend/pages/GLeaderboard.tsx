import React, {useEffect, useState} from 'react';

interface GLeaderEntry {
    username: string;
    count_level: number;
    needed_tries: number;
}


const GLeader = () => {
    const [entries, setEntries] = useState<GLeaderEntry[]>()

    useEffect(() => {
        const getGLeaderEntries = async () => {
            try {
                const response = await fetch('/api/GLeaderboard', {
                    method: 'GET',
                });
                if (!response.ok) {
                    throw new Error("Failed to fetch leaderboard");
                }
                const data = await response.json();
                setEntries(data)
            } catch (error) {
                console.log("Failed to fetch leaderboard: ", error)
            }
        }
        getGLeaderEntries();
    }, []);

    return (
        <div>
            <table className={"table"}>
                <thead>
                    <tr>
                        <th>
                            Username
                        </th>
                        <th>
                            Anzahl der gelösten Level
                        </th>
                        <th>
                            Anzahl der Versuche
                        </th>
                    </tr>
                </thead>
                <tbody>
                {entries &&
                    entries.map((entry) => (
                        <tr>
                            <td>
                                {entry.username}
                            </td>
                            <td>
                                {entry.count_level}
                            </td>
                            <td>
                                {entry.needed_tries}
                            </td>
                        </tr>
                    ))
                }
                </tbody>
            </table>
        </div>
    );
};

export default GLeader;