import { useState } from 'react';

export default function SenhaSecreta() {
    const [senha, setSenha] = useState('');
    const acessoConcedido = senha === 'REACT123';

    return (
        <div className="senha-secreta">
            <input
                className="senha-input"
                type="text"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Digite a senha secreta"
            />
            <p className="senha-status" style={{ color: acessoConcedido ? 'lime' : 'red' }}>
                {acessoConcedido ? 'Acesso Concedido' : 'Acesso Negado!'}
            </p>
        </div>
    );
}
