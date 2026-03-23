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
    return `Fala, ${item.nome}! Tudo certo? 🙌\n\nSua tattoo em ${item.estilo} no ${item.local}, com duração estimada de ${item.horas}h, ficou em R$ ${item.final}.\n\nPra garantir o horário, o sinal é de R$ ${item.sinal}, e o restante você paga no dia.\n\nQualquer dúvida só falar! 🔥`;
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 font-sans">

      {/* HEADER PREMIUM */}
      <div className="flex flex-col items-center mb-6">
        <img src="/logo.png" className="w-24 h-24 object-contain drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]" />
        <h1 className="text-3xl font-bold tracking-widest mt-2 text-yellow-400">Glebson Guera</h1>
        <p className="text-xs text-zinc-400 tracking-wider">TATTOO STUDIO</p>
      </div>

      {/* CARD */}
      <div className="bg-zinc-900 border border-yellow-500/20 p-5 rounded-2xl shadow-xl">

        <h2 className="text-sm text-yellow-400 mb-3">CONFIGURAÇÕES</h2>
        <input className="w-full p-2 mb-2 rounded bg-black border border-zinc-700" type="number" value={valorHora} onChange={(e)=>setValorHora(Number(e.target.value))} />
        <input className="w-full p-2 mb-2 rounded bg-black border border-zinc-700" type="number" value={bancada} onChange={(e)=>setBancada(Number(e.target.value))} />
        <input className="w-full p-2 mb-4 rounded bg-black border border-zinc-700" type="number" value={minimo} onChange={(e)=>setMinimo(Number(e.target.value))} />

        <h2 className="text-sm text-yellow-400 mb-3">ORÇAMENTO</h2>
        <input className="w-full p-2 mb-2 rounded bg-black border border-zinc-700" placeholder="Nome do cliente" value={nome} onChange={(e)=>setNome(e.target.value)} />

        <select className="w-full p-2 mb-2 rounded bg-black border border-zinc-700" value={estilo} onChange={(e)=>setEstilo(e.target.value)}>
          {Object.keys(multiplicadores).map((e)=>(<option key={e}>{e}</option>))}
        </select>

        <input type="number" className="w-full p-2 mb-2 rounded bg-black border border-zinc-700" value={horas} onChange={(e)=>setHoras(Number(e.target.value))} />

        <input className="w-full p-2 mb-4 rounded bg-black border border-zinc-700" placeholder="Local do corpo" value={local} onChange={(e)=>setLocal(e.target.value)} />

        <button onClick={calcular} className="w-full bg-yellow-500 text-black p-3 rounded-xl font-bold hover:scale-105 transition">
          CALCULAR
        </button>

        {resultado && (
          <div className="mt-5">
            <div className="bg-black border border-yellow-500/30 p-4 rounded-xl">
              <p className="text-lg">Valor: <strong className="text-yellow-400">R$ {resultado.final}</strong></p>
              <p className="text-lg">Sinal: <strong className="text-yellow-400">R$ {resultado.sinal}</strong></p>
            </div>

            <textarea className="w-full mt-3 p-2 rounded bg-black border border-zinc-700" rows={5} value={gerarMensagem()} readOnly />
          </div>
        )}
      </div>

      {/* HISTÓRICO */}
      <div className="mt-6">
        <h2 className="text-sm text-yellow-400 mb-2">HISTÓRICO</h2>
        {historico.map((item, i) => (
          <div key={i} className="bg-zinc-900 border border-zinc-800 p-3 mb-2 rounded-xl flex justify-between">
            <span>{item.nome}</span>
            <span className="text-yellow-400">R$ {item.final}</span>
          </div>
        ))}
      </div>

    </div>
  );
}
