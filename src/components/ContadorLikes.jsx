import { useState } from 'react';

export default function ContadorLikes() {
    const [curtidas, setCurtidas] = useState(0);

    return (
        <div className="contador-likes">
            <p className="contador-valor">
                Likes: <span>{curtidas}</span>
            </p>
            <button className="btn btn-like" onClick={() => setCurtidas(curtidas + 1)}>
                ♥️ Curtir
            </button>
        </div>
    );
}
