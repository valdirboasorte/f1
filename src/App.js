import React, { useEffect, useState } from "react";
import { Trophy, Settings } from "lucide-react";

// Componentes das telas
import { TelaMenu } from './components/telas/TelaMenu';
import { TelaEscolherAno } from './components/telas/TelaEscolherAno';
import { TelaEscolherEquipe } from './components/telas/TelaEscolherEquipe';
import { TelaFimDeTemporada } from './components/telas/TelaFimDeTemporada';
import { TelaContratos } from './components/telas/TelaContratos';
import { TelaCorridaFimDeSemana } from './components/telas/TelaCorridaFimDeSemana';

// Componentes UI
import { Button, Badge, TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from './components/ui';

// Utilitários
import { salvarJogo, carregarJogo, limparSalvamento } from './utils/salvamento';
import { aleatorioInteiro } from './data/constantes';

/**
 * Vida de Piloto F1 - Simulador estilo BitLife (2000-2010)
 * Simulação completa de carreira de piloto de Fórmula 1
 * com eventos dinicos, sistema de reputação e progressão realista
 */
export default function VidaDePilotoF1() {
  // Estado principal do jogo
  const [tela, setTela] = useState("menu");
  const [jogador, setJogador] = useState(null);
  const [ano, setAno] = useState(2005);
  const [equipe, setEquipe] = useState("");
  const [companheiroPiloto, setCompanheiroPiloto] = useState("");
  const [temporada, setTemporada] = useState(null);
  const [log, setLog] = useState([]);

  // Estados para criação de personagem
  const [nomeTemp, setNomeTemp] = useState("");
  const [nacionalidadeTemp, setNacionalidadeTemp] = useState("Brasil");
  const [personalidadeTemp, setPersonalidadeTemp] = useState("humilde");
  const [talentoSorteado, setTalentoSorteado] = useState(null);

  // Carregar jogo salvo ao iniciar
  useEffect(() => {
    const jogoSalvo = carregarJogo();
    if (jogoSalvo) {
      setTela(jogoSalvo.tela || "menu");
      setJogador(jogoSalvo.jogador);
      setAno(jogoSalvo.ano || 2005);
      setEquipe(jogoSalvo.equipe || "");
      setCompanheiroPiloto(jogoSalvo.companheiroPiloto || "");
      setTemporada(jogoSalvo.temporada);
      setLog(jogoSalvo.log || []);
    }
  }, []);

  // Salvar jogo automaticamente quando estado muda
  useEffect(() => {
    if (tela !== "menu" || jogador) {
      salvarJogo({ tela, jogador, ano, equipe, companheiroPiloto, temporada, log });
    }
  }, [tela, jogador, ano, equipe, companheiroPiloto, temporada, log]);

  // Funções principais
  const resetarTudo = () => {
    limparSalvamento();
    setTela("menu");
    setJogador(null);
    setEquipe("");
    setCompanheiroPiloto("");
    setAno(2005);
    setTemporada(null);
    setLog([]);
    // Resetar campos temporários
    setNomeTemp("");
    setNacionalidadeTemp("Brasil");
    setPersonalidadeTemp("humilde");
    setTalentoSorteado(null);
  };

  const sortearTalento = () => {
    setTalentoSorteado(aleatorioInteiro(1, 10));
  };

  const iniciarCarreira = () => {
    if (!talentoSorteado) sortearTalento();
    const talento = talentoSorteado ?? aleatorioInteiro(1, 10);
    const novoJogador = {
      nome: nomeTemp || "Rookie",
      nacionalidade: nacionalidadeTemp,
      talento,
      personalidade: personalidadeTemp,
      rep: 0,
      stress: 10,
      moral: 60
    };
    setJogador(novoJogador);
    setTela("escolherAno");
  };

  const iniciarTemporada = (companheiroPilotoEscolhido) => {
    setCompanheiroPiloto(companheiroPilotoEscolhido);
    setTela("corridaFimDeSemana");
    setLog(l => [`Contrato assinado com ${equipe}. Companheiro: ${companheiroPilotoEscolhido}.`, ...l]);
  };

  // Componente do cabeçalho
  const Cabecalho = () => (
    <div className="flex items-center justify-between gap-3 p-4 md:p-6">
      <div className="flex items-center gap-3">
        <Trophy className="w-6 h-6" />
        <div className="text-xl font-semibold">Vida de Piloto – Era 2000–2010</div>
      </div>
      <div className="flex items-center gap-2">
        {jogador && (
          <div className="flex items-center gap-3 text-sm">
            <Badge>{jogador.nome}</Badge>
            <Badge variant="secondary">Talento {jogador.talento}/10</Badge>
            <Badge variant="outline">Reputação {jogador.rep}</Badge>
            <Badge variant="outline">Moral {jogador.moral}</Badge>
            <Badge variant="outline">Stress {jogador.stress}</Badge>
          </div>
        )}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={resetarTudo}>
                <Settings className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Resetar jogo</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );

  // Renderização principal
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-800">
      <Cabecalho />
      <div className="max-w-6xl mx-auto p-4 md:p-6 grid gap-6">
        {tela === "menu" && (
          <TelaMenu
            nomeTemp={nomeTemp}
            setNomeTemp={setNomeTemp}
            nacionalidadeTemp={nacionalidadeTemp}
            setNacionalidadeTemp={setNacionalidadeTemp}
            personalidadeTemp={personalidadeTemp}
            setPersonalidadeTemp={setPersonalidadeTemp}
            talentoSorteado={talentoSorteado}
            sortearTalento={sortearTalento}
            iniciarCarreira={iniciarCarreira}
          />
        )}

        {tela === "escolherAno" && (
          <TelaEscolherAno
            ano={ano}
            setAno={setAno}
            irParaEscolhaEquipe={() => setTela("escolherEquipe")}
          />
        )}

        {tela === "escolherEquipe" && (
          <TelaEscolherEquipe
            ano={ano}
            equipe={equipe}
            setEquipe={setEquipe}
            jogador={jogador}
            voltarParaAno={() => setTela("escolherAno")}
            iniciarTemporada={iniciarTemporada}
          />
        )}

        {tela === "corridaFimDeSemana" && (
          <TelaCorridaFimDeSemana
            jogador={jogador}
            setJogador={setJogador}
            ano={ano}
            equipe={equipe}
            temporada={temporada}
            setTemporada={setTemporada}
            log={log}
            setLog={setLog}
            companheiroPiloto={companheiroPiloto}
            irParaContratos={(novaEquipe) => {
              if (novaEquipe) setEquipe(novaEquipe);
              setTela("contratos");
            }}
            irParaFimTemporada={() => setTela("fimTemporada")}
          />
        )}

        {tela === "fimTemporada" && (
          <TelaFimDeTemporada
            temporada={temporada}
            jogador={jogador}
            ano={ano}
            irParaContratos={() => setTela("contratos")}
            recomecarTemporada={() => {
              setTela("escolherEquipe");
              setEquipe("");
            }}
          />
        )}

        {tela === "contratos" && (
          <TelaContratos
            jogador={jogador}
            ano={ano}
            equipeAtual={equipe}
            avancarAno={(novaEquipe) => {
              const novoAno = Math.min(2010, ano + 1);
              setAno(novoAno);
              setEquipe(novaEquipe || equipe);
              setTemporada(null);
              setTela("corridaFimDeSemana");
              setLog(l => [`Contrato assinado: ${novaEquipe || equipe} • Próxima temporada: ${novoAno}.`, ...l]);
            }}
            voltarParaFimTemporada={() => setTela("fimTemporada")}
          />
        )}
      </div>
    </div>
  );
}