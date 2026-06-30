import React, { useState } from 'react';
import { Form, Button, Card } from 'react-bootstrap';
 
export default function FormularioCep({ onBuscarCep }) {
  const [cep, setCep] = useState('');
 
  const handleSubmit = (e) => {
    e.preventDefault();
    const cepLimpo = cep.replace(/\D/g, '');
    
    if (cepLimpo.length !== 8) {
      alert('Por favor, digite um CEP válido com 8 dígitos.');
      return;
    }
    
    onBuscarCep(cepLimpo);
  };
 
  return (
    <Card className="shadow-sm mb-4">
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formCep">
            <Form.Label className="fw-bold text-secondary">Digite o CEP desejado:</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ex: 01001000"
              maxLength="9"
              value={cep}
              onChange={(e) => setCep(e.target.value)}
            />
          </Form.Group>
          <Button variant="primary" type="submit" className="w-100 fw-bold">
            Consultar Endereço
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}