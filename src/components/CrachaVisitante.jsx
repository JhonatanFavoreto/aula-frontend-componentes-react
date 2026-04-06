export default function CrachaVisitante({ nome, acesso }) {
    return (
        <div className="cracha-visitante">
            <h2 className="cracha-nome">{nome}</h2>
            <p className="cracha-acesso">
                Nível de Acesso: <strong>{acesso}</strong>
            </p>
        </div>
    );
}
