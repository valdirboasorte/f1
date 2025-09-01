
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronsRight, Dice5 } from 'lucide-react';
import { Card, CardContent, Button, Input, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, Badge } from '../ui';

export function TelaMenu({ 
  nomeTemp, setNomeTemp,
  nacionalidadeTemp, setNacionalidadeTemp,
  personalidadeTemp, setPersonalidadeTemp,
  talentoSorteado, sortearTalento,
  iniciarCarreira
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="grid md:grid-cols-2 gap-6"
    >
      <Card className="rounded-2xl shadow-sm">
        <CardContent className="p-6 space-y-4">
          <div className="text-2xl font-bold">Novo Piloto</div>
          <div className="grid gap-3">
            <div className="grid gap-2">
              <label className="text-sm">Nome</label>
              <Input 
                placeholder="Seu nome de piloto" 
                value={nomeTemp} 
                onChange={(e) => setNomeTemp(e.target.value)} 
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm">Nacionalidade</label>
              <Input 
                placeholder="Brasil" 
                value={nacionalidadeTemp} 
                onChange={(e) => setNacionalidadeTemp(e.target.value)} 
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm">Personalidade</label>
              <Select value={personalidadeTemp} onValueChange={setPersonalidadeTemp}>
                <SelectTrigger><SelectValue placeholder="Escolha" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="humilde">Humilde</SelectItem>
                  <SelectItem value="arrogante">Arrogante</SelectItem>
                  <SelectItem value="showman">Showman</SelectItem>
                  <SelectItem value="frio">Frio</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={sortearTalento} variant="secondary">
                <Dice5 className="w-4 h-4 mr-2" />
                Sortear Talento (1–10)
              </Button>
              {talentoSorteado && <Badge className="text-base">{talentoSorteado}</Badge>}
            </div>
          </div>
          <div className="pt-2">
            <Button className="w-full" onClick={iniciarCarreira}>
              <ChevronsRight className="w-4 h-4 mr-2" />
              Começar Carreira
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl shadow-sm">
        <CardContent className="p-6 space-y-4">
          <div className="text-2xl font-bold">Como funciona</div>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>Simulação por temporada (2000–2010) com equipes e pilotos reais.</li>
            <li>O desempenho do carro segue a força do ano (ex.: Ferrari 2004 forte, 2005 mais fraca).</li>
            <li>Eventos por corrida: entrevistas, mídia, problemas técnicos, intrigas e vida pessoal.</li>
            <li>Pontuação realista por era. Moral, stress e reputação afetam seu rendimento.</li>
            <li>Salva automaticamente no seu navegador.</li>
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}
