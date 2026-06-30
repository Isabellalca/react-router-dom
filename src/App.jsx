import { Routes, Route, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { Container, Spinner, Alert } from 'react-bootstrap'
import FormularioCep from './components/FormularioCep'
import Resultado from './pages/Resultado'
 
export default function App() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState(null)
 
  const buscarCepDoViaCep = async (cep) => {
    setLoading(true)
    setErro(null)
 
    try {
      const resposta = await axios.get(`https://viacep.com.br/ws/${cep}/json/`)
      if (resposta.data.erro) {
        setErro('O CEP informado não foi encontrado.')
      } else {
        // Envia os dados da API para a nova página de resultado!
        navigate('/resultado', { state: { endereco: resposta.data } })
      }
    } catch (err) {
      setErro('Falha na comunicação com o servidor da API.')
    } finally {
      setLoading(false)
    }
  }
 
  return (
    <Routes>
      {/* Rota da Página Inicial (Formulário) */}
      <Route path="/" element={
        <Container className="py-5" style={{ maxWidth: '600px' }}>
          <div className="text-center mb-4">
            <h2 className="fw-bold">Buscador de CEP com Rotas</h2>
            <p className="text-muted">Utilizando React Router Dom para troca de janelas</p>
          </div>
 
          <FormularioCep onBuscarCep={buscarCepDoViaCep} />
 
          {loading && (
            <div className="text-center my-3">
              <Spinner animation="border" variant="primary" />
              <p className="mt-2 text-primary">A buscar endereço...</p>
            </div>
          )}
 
          {erro && <Alert variant="danger" className="mt-3 fw-bold">{erro}</Alert>}
        </Container>
      } />
 
      {/* Rota da Página de Resultado */}
      <Route path="/resultado" element={<Resultado />} />
    </Routes>
  )
}