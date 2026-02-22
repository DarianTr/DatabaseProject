import React, { useState, useEffect } from 'react';

interface TableObj {
    columns: string[];
    rows: string[][];
}

function isJSON(str) {
    try {
        return JSON.parse(str) && !!str;
    } catch (e) {
        return false;
    }
}

const SQLRes = ({text}) => {

    let obj: TableObj;
    if (isJSON(text)) {
        obj = JSON.parse(text)
    }

    return (
        <div className={"sql-answer"}>
            {isJSON(text) ?
                <table className={"tableSQL"}>
                    <thead className={"header"}>
                    <tr>
                        {obj.columns.map(v => <th key={v}>{v}</th>)}
                    </tr>
                    </thead>
                    <tbody>
                    {obj.rows && obj.rows.map((row, index) => (
                        <tr key={index}>
                            {row.map((v, i) => (
                                <td key={i}>{v}</td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
                :
                <p>{text}</p>
            }
        </div>
    );

};
export {SQLRes};