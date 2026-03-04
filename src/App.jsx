import React from 'react'
import Dashboard from './components/Dashboard'

function App() {
  const unidadesMock = [
    { id: 1, nome: 'UTI Adulto', status: 'crítico', ultimaAtualizacao: '12:30', cilindros: [1, 2] },
    { id: 2, nome: 'Pediatria', status: 'estável', ultimaAtualizacao: '11:45', cilindros: [1, 2, 3, 4] },
    { id: 3, nome: 'Emergência', status: 'alerta', ultimaAtualizacao: '12:55', cilindros: [1] }
  ]

  return <Dashboard unidades={unidadesMock} />
}

export default App