import React, { useState } from "react";
import './Adivi_num.css';

function AdivinhaNum() {
    const [numero, setNumero] = useState(() => Math.floor(Math.random() * 100) + 1);
    const [palpite, setPalpite] = useState('');
    const [dica, setDica] = useState('');
    const [tentativas, setTentativas] = useState(0);
    const [gameOver, setGameOver] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (gameOver) return;

        const valorPalpite = parseInt(palpite);

        if (isNaN(valorPalpite) || valorPalpite < 1 || valorPalpite > 100) {
            setDica('Digite um número entre 1 e 100.');
            return;
        }

        const novasTentativas = tentativas + 1;
        setTentativas(novasTentativas);

        if (valorPalpite === numero) {
            setDica('Acertou o número!');
            setGameOver(true);
        } else if (valorPalpite > numero) {
            setDica('Valor muito alto, tente um número menor.');
        } else if (valorPalpite < numero) {
            setDica('Valor muito baixo, tente um número maior.');
        }

        setPalpite(''); // Limpa o input
    };

    const reiniciarJogo = () => {
        setNumero(Math.floor(Math.random() * 100) + 1);
        setPalpite('');
        setDica('Digite um número.');
        setTentativas(0);
        setGameOver(false);
    }

    return (
        <div className="game-card">
            <h1>Adivinhe um número</h1>
            <p className="game-description">Adivinhe um número entre 1 e 100</p>
            <p className="attempts">Tentativas: {tentativas}</p>

            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    value={palpite}
                    onChange={(e) => setPalpite(e.target.value)}
                    disabled={gameOver}
                    placeholder="Digite seu palpite..."
                />
                <button
                    type="submit"
                    disabled={gameOver}
                >Enviar</button>
            </form>

            <p className="hint">{dica}</p>

            {gameOver && (
                <button
                    onClick={reiniciarJogo}
                >
                    Jogar novamente
                </button>
            )}
        </div>
    );
}

export default AdivinhaNum;
