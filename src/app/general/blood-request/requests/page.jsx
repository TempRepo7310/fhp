'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import { Plus, Edit2, Trash2, Check, Clock } from 'lucide-react';

export default function BloodRequestsPage() {
  const [requests, setRequests] = useState([
    { id: 1, patientName: 'Rajesh Kumar', bloodType: 'O+', quantity: 2, units: 'bags', status: 'fulfilled', date: '2025-01-15' },
    { id: 2, patientName: 'Priya Singh', bloodType: 'AB-', quantity: 1, units: 'bag', status: 'pending', date: '2025-01-16' },
    { id: 3, patientName: 'Amit Verma', bloodType: 'B+', quantity: 3, units: 'bags', status: 'in-progress', date: '2025-01-16' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ patientName: '', bloodType: '', quantity: 1 });

  const handleAdd = () => {
    if (formData.patientName && formData.bloodType) {
      setRequests([...requests, {
        id: Date.now(),
        patientName: formData.patientName,
        bloodType: formData.bloodType,
        quantity: parseInt(formData.quantity),
        units: parseInt(formData.quantity) > 1 ? 'bags' : 'bag',
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
      }]);
      setFormData({ patientName: '', bloodType: '', quantity: 1 });
      setShowModal(false);
    }
  };

  const getStatusColor = (status) => {
    return status === 'fulfilled' ? 'success' : status === 'in-progress' ? 'warning' : 'info';
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">🩸 Blood Requests</h1></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus size={18} className="me-2" /> New Request</Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Blood Type</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id}>
                  <td>{req.patientName}</td>
                  <td><Badge bg="danger">{req.bloodType}</Badge></td>
                  <td>{req.quantity} {req.units}</td>
                  <td><Badge bg={getStatusColor(req.status)}>{req.status.toUpperCase()}</Badge></td>
                  <td>{req.date}</td>
                  <td>
                    <Button variant="success" size="sm" className="me-2" title="Fulfill"><Check size={16} /></Button>
                    <Button variant="warning" size="sm" className="me-2"><Edit2 size={16} /></Button>
                    <Button variant="danger" size="sm" onClick={() => setRequests(requests.filter(r => r.id !== req.id))}><Trash2 size={16} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>New Blood Request</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Patient Name</Form.Label>
              <Form.Control type="text" placeholder="Enter patient name" value={formData.patientName} onChange={(e) => setFormData({ ...formData, patientName: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Blood Type</Form.Label>
              <Form.Select value={formData.bloodType} onChange={(e) => setFormData({ ...formData, bloodType: e.target.value })}>
                <option>Select Blood Type</option>
                <option>O+</option>
                <option>O-</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Quantity (bags)</Form.Label>
              <Form.Control type="number" min="1" placeholder="0" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleAdd}>Create Request</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
