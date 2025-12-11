'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import { Plus, Edit2, Trash2, Copy, Eye, EyeOff } from 'lucide-react';

export default function APIKeysPage() {
  const [keys, setKeys] = useState([
    { id: 1, name: 'Production API', key: 'pk_live_***************abc123', status: 'active', lastUsed: '2025-01-16', created: '2024-08-10' },
    { id: 2, name: 'Development API', key: 'pk_test_***************xyz789', status: 'active', lastUsed: '2025-01-15', created: '2024-12-01' },
    { id: 3, name: 'Testing API', key: 'pk_test_***************def456', status: 'inactive', lastUsed: '2025-01-10', created: '2024-11-20' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '' });
  const [showKey, setShowKey] = useState({});

  const handleAdd = () => {
    if (formData.name) {
      setKeys([...keys, {
        id: Date.now(),
        name: formData.name,
        key: 'pk_live_' + Math.random().toString(36).substring(7) + Math.random().toString(36).substring(7),
        status: 'active',
        lastUsed: 'Never',
        created: new Date().toISOString().split('T')[0],
      }]);
      setFormData({ name: '' });
      setShowModal(false);
    }
  };

  const copyToClipboard = (key) => {
    navigator.clipboard.writeText(key);
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">🔑 API Keys</h1></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus size={18} className="me-2" /> Generate Key</Button>
        </Col>
      </Row>

      <Card className="shadow-sm mb-4">
        <Card.Header className="bg-light">
          <Card.Title className="mb-0">Active Keys</Card.Title>
        </Card.Header>
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Key Name</th>
                <th>API Key</th>
                <th>Status</th>
                <th>Last Used</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {keys.map((apiKey) => (
                <tr key={apiKey.id}>
                  <td>{apiKey.name}</td>
                  <td>
                    <code className="text-muted">{showKey[apiKey.id] ? apiKey.key : apiKey.key.substring(0, 10) + '...'}</code>
                    <Button variant="link" size="sm" className="ms-2" onClick={() => copyToClipboard(apiKey.key)}><Copy size={14} /></Button>
                  </td>
                  <td><Badge bg={apiKey.status === 'active' ? 'success' : 'secondary'}>{apiKey.status.toUpperCase()}</Badge></td>
                  <td><small className="text-muted">{apiKey.lastUsed}</small></td>
                  <td><small className="text-muted">{apiKey.created}</small></td>
                  <td>
                    <Button variant="info" size="sm" className="me-2" onClick={() => setShowKey({ ...showKey, [apiKey.id]: !showKey[apiKey.id] })}>{showKey[apiKey.id] ? <EyeOff size={14} /> : <Eye size={14} />}</Button>
                    <Button variant="warning" size="sm" className="me-2"><Edit2 size={14} /></Button>
                    <Button variant="danger" size="sm" onClick={() => setKeys(keys.filter(k => k.id !== apiKey.id))}><Trash2 size={14} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Card className="shadow-sm">
        <Card.Header className="bg-light">
          <Card.Title className="mb-0">API Documentation</Card.Title>
        </Card.Header>
        <Card.Body>
          <p className="text-muted">Keep your API keys secure and never share them publicly. Use different keys for development and production environments.</p>
          <p className="text-muted">For API documentation, visit: <code>https://api.hospital.dev/docs</code></p>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Generate New API Key</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Key Name</Form.Label>
              <Form.Control type="text" placeholder="e.g., Production API" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Check type="radio" name="keyType" label="Production" defaultChecked />
              <Form.Check type="radio" name="keyType" label="Testing" />
              <Form.Check type="radio" name="keyType" label="Development" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleAdd}>Generate Key</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
