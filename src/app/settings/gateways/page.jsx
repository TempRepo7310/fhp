'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge } from 'react-bootstrap';

export default function PaymentGatewaysPage() {
  const [gateways, setGateways] = useState([
    { id: 1, name: 'Razorpay', status: 'active', apiKey: 'key_live_***', testMode: false },
    { id: 2, name: 'PayPal', status: 'inactive', apiKey: '', testMode: true },
    { id: 3, name: 'Stripe', status: 'active', apiKey: 'sk_live_***', testMode: false },
  ]);

  const [selectedGateway, setSelectedGateway] = useState(null);
  const [formData, setFormData] = useState({});

  const handleGatewaySelect = (gateway) => {
    setSelectedGateway(gateway);
    setFormData({ apiKey: gateway.apiKey, testMode: gateway.testMode });
  };

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSave = () => {
    alert(`${selectedGateway.name} settings saved!`);
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">💳 Payment Gateways</h1></Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="shadow-sm mb-4">
            <Card.Header>
              <Card.Title className="mb-0">Configure Payment Gateways</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="list-group mb-4">
                {gateways.map((gateway) => (
                  <div key={gateway.id} className="list-group-item d-flex justify-content-between align-items-center" style={{ cursor: 'pointer' }} onClick={() => handleGatewaySelect(gateway)}>
                    <div>
                      <h6 className="mb-1">{gateway.name}</h6>
                      <small className="text-muted">{gateway.testMode ? 'Test Mode' : 'Live Mode'}</small>
                    </div>
                    <Badge bg={gateway.status === 'active' ? 'success' : 'secondary'}>{gateway.status.toUpperCase()}</Badge>
                  </div>
                ))}
              </div>

              {selectedGateway && (
                <Form>
                  <h5 className="mb-3">Configure {selectedGateway.name}</h5>
                  <Form.Group className="mb-3">
                    <Form.Label>API Key</Form.Label>
                    <Form.Control type="password" name="apiKey" value={formData.apiKey} onChange={handleChange} placeholder="Enter API key" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Check type="checkbox" name="testMode" label="Use Test/Sandbox Mode" checked={formData.testMode} onChange={handleChange} />
                  </Form.Group>

                  <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                    <Button variant="secondary">Cancel</Button>
                    <Button variant="primary" onClick={handleSave}>Save Configuration</Button>
                  </div>
                </Form>
              )}
            </Card.Body>
          </Card>

          <Card className="shadow-sm">
            <Card.Header>
              <Card.Title className="mb-0">Gateway Status</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="list-group">
                {gateways.map((gateway) => (
                  <div key={gateway.id} className="list-group-item d-flex justify-content-between">
                    <span>{gateway.name}</span>
                    <span className={gateway.status === 'active' ? 'text-success' : 'text-muted'}>
                      ● {gateway.status === 'active' ? 'Connected' : 'Not Configured'}
                    </span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
