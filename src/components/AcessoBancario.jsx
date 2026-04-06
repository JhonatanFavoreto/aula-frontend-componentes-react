import { useState } from 'react';

export default function AcessoBancario() {
    const [estaLogado, setEstaLogado] = useState(false);

    return (
        <div className="acesso-bancario">
            {estaLogado ? (
                <p className="acesso-logado">🔑 Bem vindo ao Dashboard</p>
            ) : (
                <button className="btn btn-login" onClick={() => setEstaLogado(!estaLogado)}>
                    Fazer Login
                </button>
            )}
        </div>
    );
}
