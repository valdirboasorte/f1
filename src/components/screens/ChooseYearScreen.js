
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronsRight, Gauge } from 'lucide-react';
import { Card, CardContent, Button, Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../ui';
import { CAR_RATINGS } from '../../data/carRatings';
import { RACE_COUNTS } from '../../data/constants';

const ALL_YEARS = Object.keys(CAR_RATINGS).map((y) => Number(y));

export function ChooseYearScreen({ year, setYear, setScreen }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-2 gap-6">
      <Card className="rounded-2xl">
        <CardContent className="p-6 space-y-3">
          <div className="text-2xl font-bold">Escolha o ano de estreia</div>
          <Select value={String(year)} onValueChange={(v) => setYear(Number(v))}>
            <SelectTrigger className="mt-1"><SelectValue placeholder="Ano" /></SelectTrigger>
            <SelectContent>
              {ALL_YEARS.map((y) => (<SelectItem key={y} value={String(y)}>{y}</SelectItem>))}
            </SelectContent>
          </Select>
          <div className="text-sm text-slate-600">Corridas no ano: {RACE_COUNTS[year] ?? 16}</div>
          <Button onClick={() => setScreen("chooseTeam")} className="mt-2">
            <ChevronsRight className="w-4 h-4 mr-2" />Escolher Equipe
          </Button>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardContent className="p-6">
          <div className="text-2xl font-bold mb-2">Força dos carros em {year}</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
            {Object.entries(CAR_RATINGS[year]).sort((a,b)=>b[1]-a[1]).map(([t, r]) => (
              <div key={t} className="flex items-center justify-between bg-white rounded-xl p-2 shadow">
                <div className="font-medium">{t}</div>
                <div className="flex items-center gap-2">
                  <Gauge className="w-4 h-4" />
                  <span>{r}/10</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
