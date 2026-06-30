import { useLocation, useNavigate } from 'react-router-dom'
import { Button, Container, Card, ListGroup } from 'react-bootstrap'
 
export default function Resultado() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const endereco = state?.endereco
 
  return (
    <Container className="mt-4" style={{ maxWidth: '600px' }}>
      <Card className="shadow-sm border-success">
        <Card.Header className="bg-success text-white fw-bold h4">
          Endereço Encontrado
        </Card.Header>
        <Card.Body>
          {endereco ? (
            <ListGroup variant="flush" className="mb-3">
              <ListGroup.Item><strong>Rua:</strong> {endereco.logradouro || 'Não informado'}</ListGroup.Item>
              <ListGroup.Item><strong>Bairro:</strong> {endereco.bairro || 'Não informado'}</ListGroup.Item>
              <ListGroup.Item><strong>Cidade:</strong> {endereco.localidade} / {endereco.uf}</ListGroup.Item>
            </ListGroup>
          ) : (
            <p className="text-danger">Nenhum dado de endereço recebido.</p>
          )}
          
          <Button variant="secondary" className="w-100 fw-bold" onClick={() => navigate('/')}>
            Voltar para a Busca
          </Button>
        </Card.Body>
      </Card>
    </Container>
  )
}
 