export default function AvisoSistema({ mensagem, corAlerta }) {
    return (
        <div className="aviso-sistema">
            <p className="aviso-texto" style={{ color: corAlerta }}>
                {mensagem}
            </p>
        </div>
    );
}
