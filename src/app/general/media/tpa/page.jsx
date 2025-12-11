'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function TPAPage() {
  const [tpas, setTPAs] = useState([
    { id: 1, name: 'ESIS', code: 'TPA001', status: 'active', contact: '1800-123-4567', members: 45000 },
    { id: 2, name: 'Apollo Insurance', code: 'TPA002', status: 'active', contact: '1800-999-9999', members: 32000 },
    { id: 3, name: 'Max Bupa', code: 'TPA003', status: 'inactive', contact: '1800-888-8888', members: 28000 },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', code: '', contact: '' });

  const handleAdd = () => {
    if (formData.name && formData.code) {
      setTPAs([...tpas, {
        id: Date.now(),
        name: formData.name,
        code: formData.code,
        contact: formData.contact,
        status: 'active',
        members: 0,
      }]);
      setFormData({ name: '', code: '', contact: '' });
      setShowModal(false);
    }
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">🤝 TPA Management</h1></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus size={18} className="me-2" /> Add TPA</Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>TPA Name</th>
                <th>Code</th>
                <th>Contact</th>
                <th>Members</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tpas.map((tpa) => (
                <tr key={tpa.id}>
                  <td>{tpa.name}</td>
                  <td>{tpa.code}</td>
                  <td>{tpa.contact}</td>
                  <td>{tpa.members.toLocaleString()}</td>
                  <td><Badge bg={tpa.status === 'active' ? 'success' : 'danger'}>{tpa.status.toUpperCase()}</Badge></td>
                  <td>
                    <Button variant="warning" size="sm" className="me-2"><Edit2 size={16} /></Button>
                    <Button variant="danger" size="sm" onClick={() => setTPAs(tpas.filter(t => t.id !== tpa.id))}><Trash2 size={16} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New TPA</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>TPA Name</Form.Label>
              <Form.Control type="text" placeholder="e.g., ESIS" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>TPA Code</Form.Label>
              <Form.Control type="text" placeholder="e.g., TPA001" value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Contact Number</Form.Label>
              <Form.Control type="text" placeholder="e.g., 1800-123-4567" value={formData.contact} onChange={(e) => setFormData({ ...formData, contact: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleAdd}>Add TPA</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
