import { useState } from 'react';

export default function Disjuntor() {
    const [ligado, setLigado] = useState(false);

    return (
        <div className="disjuntor">
            <h2 className={`disjuntor-status ${ligado ? 'is-on' : 'is-off'}`}>
                Status: {ligado ? 'Sistema ON' : 'Sistema OFF'}
            </h2>
            <button
                className={`btn btn-disjuntor ${ligado ? 'btn-danger' : 'btn-safe'}`}
                onClick={() => setLigado(!ligado)}>
                {ligado ? 'Desligar Motor' : 'Ligar Motor'}
            </button>
        </div>
    );
}
