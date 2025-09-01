
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronsRight, Gauge } from 'lucide-react';
import { Card, CardContent, Button, Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../ui';
import { TODOS_OS_ANOS, CORRIDAS_POR_ANO } from '../../data/constantes';
import { AVALIACOES_CARROS } from '../../data/avaliacaoCarros';

export function TelaEscolherAno({ ano, setAno, irParaEscolhaEquipe }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="grid md:grid-cols-2 gap-6"
    >
      <Card className="rounded-2xl">
        <CardContent className="p-6 space-y-3">
          <div className="text-2xl font-bold">Escolha o ano de estreia</div>
          <Select value={String(ano)} onValueChange={(v) => setAno(Number(v))}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Ano" />
            </SelectTrigger>
            <SelectContent>
              {TODOS_OS_ANOS.map((a) => (
                <SelectItem key={a} value={String(a)}>{a}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="text-sm text-slate-600">
            Corridas no ano: {CORRIDAS_POR_ANO[ano] ?? 16}
          </div>
          <Button onClick={irParaEscolhaEquipe} className="mt-2">
            <ChevronsRight className="w-4 h-4 mr-2" />
            Escolher Equipe
          </Button>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardContent className="p-6">
          <div className="text-2xl font-bold mb-2">Força dos carros em {ano}</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
            {Object.entries(AVALIACOES_CARROS[ano] || {})
              .sort((a, b) => b[1] - a[1])
              .map(([equipe, avaliacao]) => (
                <div key={equipe} className="flex items-center justify-between bg-white rounded-xl p-2 shadow">
                  <div className="font-medium">{equipe}</div>
                  <div className="flex items-center gap-2">
                    <Gauge className="w-4 h-4" />
                    <span>{avaliacao}/10</span>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
