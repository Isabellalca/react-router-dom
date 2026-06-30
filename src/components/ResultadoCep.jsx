import React from 'react';
import { Card, ListGroup } from 'react-bootstrap';
 
export default function ResultadoCep({ dadosEndereco }) {
  if (!dadosEndereco) return null;
 
  return (
    <Card className="shadow-sm border-success mt-3">
      <Card.Header className="bg-success text-white fw-bold">
        Endereço Encontrado
      </Card.Header>
      <ListGroup variant="flush">
        <ListGroup.Item><strong>Logradouro:</strong> {dadosEndereco.logradouro || 'Não informado'}</ListGroup.Item>
        <ListGroup.Item><strong>Bairro:</strong> {dadosEndereco.bairro || 'Não informado'}</ListGroup.Item>
        <ListGroup.Item><strong>Cidade (Localidade):</strong> {dadosEndereco.localidade}</ListGroup.Item>
        <ListGroup.Item><strong>Estado (UF):</strong> {dadosEndereco.uf}</ListGroup.Item>
        <ListGroup.Item><strong>DDD:</strong> {dadosEndereco.ddd}</ListGroup.Item>
      </ListGroup>
    </Card>
  );
}
 