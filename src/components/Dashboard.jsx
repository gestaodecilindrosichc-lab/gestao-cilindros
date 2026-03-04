import React from 'react';
import { 
  AlertTriangle, 
  BatteryCharging, 
  ArrowRightLeft, 
  Activity, 
  Clock, 
  ChevronRight 
} from 'lucide-react';

const Dashboard = ({ unidades }) => {
  const totalCilindros = unidades.reduce((acc, u) => acc + (u.cilindros?.length || 0), 0);
  const unidadesCriticas = unidades.filter(u => u.status === 'crítico').length;
  const unidadesAlerta = unidades.filter(u => u.status === 'alerta').length;

  return (
    <div className="p-6 bg-slate-50 min-h-screen font-sans text-slate-900">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Painel de Gestão OxyFlow</h1>
          <p className="text-slate-500 text-sm flex items-center gap-2">
            <Clock size={14} /> Monitorização em tempo real
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <KPICard title="Total Cilindros" value={totalCilindros} icon={<Activity />} color="blue" />
        <KPICard title="Crítico" value={unidadesCriticas} icon={<AlertTriangle />} color="red" />
        <KPICard title="Alerta" value={unidadesAlerta} icon={<BatteryCharging />} color="amber" />
        <KPICard title="Transferências" value="12" icon={<ArrowRightLeft />} color="indigo" />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-400">
            <tr>
              <th className="p-4 font-semibold">Unidade</th>
              <th className="p-4 font-semibold">Última Atualização</th>
              <th className="p-4 font-semibold">Estado</th>
              <th className="p-4 font-semibold text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {unidades.map((unidade) => (
              <tr key={unidade.id} className="hover:bg-slate-50/80 transition-all">
                <td className="p-4 font-bold text-slate-700">{unidade.nome}</td>
                <td className="p-4 text-sm text-slate-500">{unidade.ultimaAtualizacao}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-black border uppercase ${
                    unidade.status === 'crítico' ? 'bg-red-100 text-red-700 border-red-200' : 
                    unidade.status === 'alerta' ? 'bg-amber-100 text-amber-700 border-amber-200' : 
                    'bg-green-100 text-green-700 border-green-200'
                  }`}>
                    {unidade.status}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <button className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-1 mx-auto">
                    Gerir <ChevronRight size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const KPICard = ({ title, value, icon, color }) => {
  const themes = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    red: "bg-red-50 text-red-600 border-red-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100"
  };
  return (
    <div className={`bg-white p-6 rounded-2xl border shadow-sm ${themes[color]}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold uppercase opacity-70 mb-1">{title}</p>
          <p className="text-3xl font-black">{value}</p>
        </div>
        <div className="p-3 rounded-xl bg-white shadow-inner">{icon}</div>
      </div>
    </div>
  );
};

export default Dashboard;