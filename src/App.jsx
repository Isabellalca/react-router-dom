import React, { useState } from 'react';
import axios from 'axios';
import { Container, Alert, Spinner } from 'react-bootstrap';
import FormularioCep from './components/FormularioCep';
import ResultadoCep from './components/ResultadoCep';
 
export default function App() {
  const [dadosEndereco, setDadosEndereco] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);
 
  const buscarCepDoViaCep = async (cep) => {
    setLoading(true);
    setErro(null);
    setDadosEndereco(null);
 
    try {
      const resposta = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
      if (resposta.data.erro) {
        setErro('O CEP informado não foi encontrado na base de dados.');
      } else {
        setDadosEndereco(resposta.data);
      }
    } catch (err) {
      setErro('Falha na comunicação com o servidor da API. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <Container className="py-5" style={{ maxWidth: '600px' }}>
      <div className="text-center mb-4">
        <h2 className="fw-bold text-dark">Buscador de CEP Inteligente</h2>
        <p className="text-muted">Demonstração Prática de Fluxo de Dados React (Pai e Filho)</p>
      </div>
 
      <FormularioCep onBuscarCep={buscarCepDoViaCep} />
 
      {loading && (
        <div className="text-center my-3">
          <Spinner animation="border" variant="primary" role="status" />
          <p className="mt-2 text-primary">Buscando informações no ViaCEP...</p>
        </div>
      )}
 
      {erro && <Alert variant="danger" className="mt-3 fw-bold">{erro}</Alert>}
 
      <ResultadoCep dadosEndereco={dadosEndereco} />
    </Container>
  );
}