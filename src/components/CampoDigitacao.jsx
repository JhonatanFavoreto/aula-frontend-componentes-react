import { useState } from 'react';

export default function CampoDigitacao() {
    const [termo, setTermo] = useState('');

    return (
        <div className="campo-digitacao">
            <h1 className="campo-preview">{termo}</h1>
            <input
                className="campo-input"
                type="text"
                value={termo}
                onChange={(e) => setTermo(e.target.value)}
                placeholder="Digite algo aqui..."
            />
        </div>
    );
}
