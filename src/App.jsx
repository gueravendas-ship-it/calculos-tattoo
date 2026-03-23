
import { useState, useEffect } from "react";

export default function App() {
  const [nome, setNome] = useState("");
  const [estilo, setEstilo] = useState("Realismo");
  const [horas, setHoras] = useState(1);
  const [local, setLocal] = useState("");
  const [resultado, setResultado] = useState(null);
  const [historico, setHistorico] = useState([]);

  const [valorHora, setValorHora] = useState(100);
  const [bancada, setBancada] = useState(50);
  const [minimo, setMinimo] = useState(200);

  const multiplicadores = {
    "Fine Line": 1.0,
    "Blackwork": 1.1,
    "Realismo": 1.4,
    "Colorido": 1.2,
  };

  const arredondar = (valor) => Math.round(valor / 10) * 10;

  useEffect(() => {
    const saved = localStorage.getItem("historicoTattoo");
    if (saved) setHistorico(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("historicoTattoo", JSON.stringify(historico));
  }, [historico]);

  const calcular = () => {
    let base = valorHora * horas;
    let total = (base + bancada) * multiplicadores[estilo];
    if (total < minimo) total = minimo;

    const final = arredondar(total);
    const sinal = arredondar(final * 0.3);

    const novo = { nome, estilo, horas, local, final, sinal };
    setResultado(novo);
    setHistorico([novo, ...historico]);
  };

  const gerarMensagem = (item = resultado) => {
    if (!item) return "";
    return `Fala, ${item.nome}! Tudo certo? 🙌

Sua tattoo em ${item.estilo} no ${item.local}, com duração estimada de ${item.horas}h, ficou em R$ ${item.final}.

Pra garantir o horário, o sinal é de R$ ${item.sinal}, e o restante você paga no dia.

Qualquer dúvida só falar! 🔥`;
  };

  return (
    <div style={{background:"#000",color:"#fff",minHeight:"100vh",padding:"20px"}}>
      <h1>Calculadora Tattoo</h1>

      <input placeholder="Nome" value={nome} onChange={e=>setNome(e.target.value)} /><br/>
      <select value={estilo} onChange={e=>setEstilo(e.target.value)}>
        {Object.keys(multiplicadores).map(e=>(<option key={e}>{e}</option>))}
      </select><br/>
      <input type="number" value={horas} onChange={e=>setHoras(Number(e.target.value))} /><br/>
      <input placeholder="Local" value={local} onChange={e=>setLocal(e.target.value)} /><br/>

      <button onClick={calcular}>Calcular</button>

      {resultado && (
        <div>
          <p>Valor: R$ {resultado.final}</p>
          <p>Sinal: R$ {resultado.sinal}</p>
          <textarea value={gerarMensagem()} readOnly rows={6} style={{width:"100%"}} />
        </div>
      )}
    </div>
  );
}
