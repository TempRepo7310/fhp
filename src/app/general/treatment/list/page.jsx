'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function TreatmentsListPage() {
  const [treatments, setTreatments] = useState([
    { id: 1, name: 'Root Canal Treatment', description: 'Endodontic treatment', cost: 5000, status: 'active', category: 'Dental' },
    { id: 2, name: 'Dental Implant', description: 'Tooth replacement', cost: 25000, status: 'active', category: 'Dental' },
    { id: 3, name: 'Knee Replacement Surgery', description: 'Orthopedic procedure', cost: 350000, status: 'active', category: 'Orthopedics' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '', cost: '', category: '' });

  const handleAdd = () => {
    if (formData.name && formData.cost) {
      setTreatments([...treatments, {
        id: Date.now(),
        name: formData.name,
        description: formData.description,
        cost: parseFloat(formData.cost),
        status: 'active',
        category: formData.category,
      }]);
      setFormData({ name: '', description: '', cost: '', category: '' });
      setShowModal(false);
    }
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">📊 Treatments List</h1></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus size={18} className="me-2" /> Add Treatment</Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Treatment Name</th>
                <th>Description</th>
                <th>Category</th>
                <th>Cost (₹)</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {treatments.map((treatment) => (
                <tr key={treatment.id}>
                  <td>{treatment.name}</td>
                  <td>{treatment.description}</td>
                  <td>{treatment.category}</td>
                  <td>₹{treatment.cost.toLocaleString()}</td>
                  <td><Badge bg="success">{treatment.status.toUpperCase()}</Badge></td>
                  <td>
                    <Button variant="warning" size="sm" className="me-2"><Edit2 size={16} /></Button>
                    <Button variant="danger" size="sm" onClick={() => setTreatments(treatments.filter(t => t.id !== treatment.id))}><Trash2 size={16} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Treatment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Treatment Name</Form.Label>
              <Form.Control type="text" placeholder="e.g., Root Canal Treatment" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={2} placeholder="Brief description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control type="text" placeholder="e.g., Dental" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Cost (₹)</Form.Label>
              <Form.Control type="number" placeholder="0" value={formData.cost} onChange={(e) => setFormData({ ...formData, cost: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleAdd}>Add Treatment</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
