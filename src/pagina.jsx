import React from 'react';
import './index.css';

const ComponenteUno = () => {
    return (
        <div className="component1">
            <nav>
                <h2>COMPONENTE UNO</h2>
            </nav>
        </div>
    )

}

 export const ComponenteTres = () => {
    return (
            <div className="component3">
                <div className="component">
                    <p>COMPONENTE TRES</p>
                </div>
                <h1>Titulo</h1>
            </div>  
    )
}

export const ComponenteDos = () => {
    return (
        <div className="component2">
            <p>COMPONETE DOS</p>
        </div>
    )
}


export default ComponenteUno;





