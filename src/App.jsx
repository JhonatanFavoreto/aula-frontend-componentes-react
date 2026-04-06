import './App.css';
import BotaoVerde from './components/BotaoVerde';
import CabecalhoLoja from './components/CabecalhoLoja';
import BotaoUniversal from './components/BotaoUniversal';
import CrachaVisitante from './components/CrachaVisitante';
import AvisoSistema from './components/AvisoSistema';
import ContadorLikes from './components/ContadorLikes';
import Disjuntor from './components/Disjuntor';
import CampoDigitacao from './components/CampoDigitacao';
import AcessoBancario from './components/AcessoBancario';
import SenhaSecreta from './components/SenhaSecreta';

export default function App() {
    return (
        <main className="app-shell">
            <header className="app-header">
                <p className="app-kicker">React Playground</p>
                <h1 className="app-title">Laboratorio de Componentes</h1>
                <p className="app-subtitle">Exemplos com props, estado e interacao.</p>
            </header>

            <section className="demo-grid">
                <article className="demo-card">
                    <BotaoVerde />
                </article>

                <article className="demo-card">
                    <CabecalhoLoja />
                </article>

                <article className="demo-card demo-card-inline">
                    <BotaoUniversal textoBotao="Fazer Cadastro" />
                    <BotaoUniversal textoBotao="Entrar" />
                    <BotaoUniversal textoBotao="Recuperar Senha" />
                </article>

                <article className="demo-card">
                    <CrachaVisitante nome="Ana Silva" acesso="Nível 3" />
                </article>

                <article className="demo-card">
                    <AvisoSistema mensagem="Sistema em manutenção!" corAlerta="orange" />
                </article>

                <article className="demo-card">
                    <ContadorLikes />
                </article>

                <article className="demo-card">
                    <Disjuntor />
                </article>

                <article className="demo-card">
                    <CampoDigitacao />
                </article>

                <article className="demo-card">
                    <AcessoBancario />
                </article>

                <article className="demo-card">
                    <SenhaSecreta />
                </article>
            </section>
        </main>
    );
}
