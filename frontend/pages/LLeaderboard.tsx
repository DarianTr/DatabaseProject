import React, {useEffect, useState} from 'react';

interface LLeaderEntry {
    username: string;
    needed_tries: number;
}


const LLeader = ({l}) => {
    const [entries, setEntries] = useState<LLeaderEntry[]>()

    useEffect(() => {
        const getGLeaderEntries = async () => {
            try {
                const response = await fetch('/api/LLeaderboard', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ l }),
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

export default LLeader;