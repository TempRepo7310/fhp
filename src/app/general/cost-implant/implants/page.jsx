'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function ImplantsPage() {
  const [implants, setImplants] = useState([
    { id: 1, name: 'Dental Implant (Titanium)', manufacturer: 'Straumann', cost: 25000, lifespan: '10-15 years', status: 'active' },
    { id: 2, name: 'Knee Implant (Joint)', manufacturer: 'Zimmer Biomet', cost: 250000, lifespan: '15-20 years', status: 'active' },
    { id: 3, name: 'Hip Implant', manufacturer: 'DePuy Synthes', cost: 300000, lifespan: '20-25 years', status: 'active' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', manufacturer: '', cost: '', lifespan: '' });

  const handleAdd = () => {
    if (formData.name && formData.cost) {
      setImplants([...implants, {
        id: Date.now(),
        name: formData.name,
        manufacturer: formData.manufacturer,
        cost: parseFloat(formData.cost),
        lifespan: formData.lifespan,
        status: 'active',
      }]);
      setFormData({ name: '', manufacturer: '', cost: '', lifespan: '' });
      setShowModal(false);
    }
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">⚙️ Implant Master</h1></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus size={18} className="me-2" /> Add Implant</Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Implant Name</th>
                <th>Manufacturer</th>
                <th>Cost (₹)</th>
                <th>Lifespan</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {implants.map((implant) => (
                <tr key={implant.id}>
                  <td>{implant.name}</td>
                  <td>{implant.manufacturer}</td>
                  <td>₹{implant.cost.toLocaleString()}</td>
                  <td>{implant.lifespan}</td>
                  <td><Badge bg="success">{implant.status.toUpperCase()}</Badge></td>
                  <td>
                    <Button variant="warning" size="sm" className="me-2"><Edit2 size={16} /></Button>
                    <Button variant="danger" size="sm" onClick={() => setImplants(implants.filter(i => i.id !== implant.id))}><Trash2 size={16} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Implant</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Implant Name</Form.Label>
              <Form.Control type="text" placeholder="e.g., Dental Implant (Titanium)" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Manufacturer</Form.Label>
              <Form.Control type="text" placeholder="e.g., Straumann" value={formData.manufacturer} onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Cost (₹)</Form.Label>
              <Form.Control type="number" placeholder="0" value={formData.cost} onChange={(e) => setFormData({ ...formData, cost: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Lifespan</Form.Label>
              <Form.Control type="text" placeholder="e.g., 10-15 years" value={formData.lifespan} onChange={(e) => setFormData({ ...formData, lifespan: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleAdd}>Add Implant</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
