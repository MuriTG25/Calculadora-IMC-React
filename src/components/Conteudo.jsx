import { CalculadoraIMC } from "./CalculadoraIMC";
import { useState } from "react";

export function Conteudo() {
    const [peso, setPeso] = useState("");
    const [altura, setAltura] = useState("");
    const [resultado, setResultado] = useState(null);

    function handleSubmit(e) {
        e.preventDefault();
        const imc = CalculadoraIMC(peso, altura);
        if (imc) {
            setResultado(imc.toFixed(2));
        }
    }

    return (
        <div className="container mt-4">
            <h2>Calculadora de IMC</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Peso (kg)</label>
                    <input
                        type="number"
                        className="form-control"
                        value={peso}
                        onChange={(e) => setPeso(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Altura (m)</label>
                    <input
                        type="number"
                        step="0.01"
                        className="form-control"
                        value={altura}
                        onChange={(e) => setAltura(e.target.value)}
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    Calcular
                </button>
            </form>
            {resultado && (
                <div className="mt-3">
                    <h4>Seu IMC: {resultado}</h4>
                </div>
            )}
        </div>
    );
}