import React, {useState} from "react";
import {Link, Navigate} from "react-router-dom";
import Collapsible from "./Collapsible";


export enum Status {
    Solved,
    Open,
    Closed,
}

export interface LevelObj {
    id: number,
    status: Status,
    tries: number,
    name: string;
}

export interface Module {
    id: number;
    description: string;
    status: Status;
    levels: LevelObj[];
}


const LevelListItem = ({l}) => {
    const isSolved = l.status == Status.Solved;
    const isOpen = l.status == Status.Open;
    const isClosed = l.status == Status.Closed;

    const handleClick = () => {
        if (!isClosed) {
            return window.location.href = '/level/?levelID=' + l.id;

        }
    }

    return (
      <div className={"level-item"} onClick={handleClick} aria-disabled={isClosed}>
          <a className={"level-icon"}>
              {isSolved && "check_circle"}
              {/*{isOpen && "lock_open"}*/}
              {/*{isClosed && "lock"}*/}
          </a>
          <a>
              <h4>
                  {"Level " + l.name}
              </h4>
          </a>
            {
                isSolved && <a><h4 className={"tries"}>{l.tries + " Versuche"}</h4></a>
            }
      </div>
    );
}


const Modules = ({m}) => {
    const isSolved = m.status == Status.Solved;
    const isOpen = m.status == Status.Open;
    const isClosed = m.status == Status.Closed;


    return (
        <div className={(isClosed) ? 'is-disabled' : ''} aria-disabled={isClosed}>
            <div className={"module-item"}>
                <a className={"level-icon"}>
                    {isSolved && "check_circle"}
                    {isOpen && "lock_open"}
                    {isClosed && "lock"}
                </a>
                <a className={"module-header"}>
                    {
                       <Collapsible title={m.id + ": " + m.description}  Component={
                           <ul>
                           {
                               !isClosed && m.levels && m.levels.map((l) => <li><LevelListItem l={l}/></li>)
                           }
                           </ul>
                       }/>
                    }
                </a>
            </div>
        </div>
    );
}


export default Modules;