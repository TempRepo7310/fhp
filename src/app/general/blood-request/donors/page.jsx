'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import { Plus, Edit2, Trash2, Heart } from 'lucide-react';

export default function DonorsPage() {
  const [donors, setDonors] = useState([
    { id: 1, name: 'Rajesh Kumar', bloodType: 'O+', lastDonated: '2025-01-10', status: 'eligible' },
    { id: 2, name: 'Priya Singh', bloodType: 'AB-', lastDonated: '2024-12-15', status: 'eligible' },
    { id: 3, name: 'Amit Verma', bloodType: 'B+', lastDonated: '2025-01-16', status: 'donated' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', bloodType: '', phone: '', email: '' });

  const handleAdd = () => {
    if (formData.name && formData.bloodType) {
      setDonors([...donors, {
        id: Date.now(),
        name: formData.name,
        bloodType: formData.bloodType,
        lastDonated: new Date().toISOString().split('T')[0],
        status: 'eligible',
      }]);
      setFormData({ name: '', bloodType: '', phone: '', email: '' });
      setShowModal(false);
    }
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">👨‍🩺 Donor Registration</h1></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus size={18} className="me-2" /> Register Donor</Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Donor Name</th>
                <th>Blood Type</th>
                <th>Last Donated</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {donors.map((donor) => (
                <tr key={donor.id}>
                  <td>{donor.name}</td>
                  <td><Badge bg="danger">{donor.bloodType}</Badge></td>
                  <td>{donor.lastDonated}</td>
                  <td><Badge bg={donor.status === 'eligible' ? 'success' : 'warning'}>{donor.status.toUpperCase()}</Badge></td>
                  <td>
                    <Button variant="info" size="sm" className="me-2" title="Request Donation"><Heart size={16} /></Button>
                    <Button variant="warning" size="sm" className="me-2"><Edit2 size={16} /></Button>
                    <Button variant="danger" size="sm" onClick={() => setDonors(donors.filter(d => d.id !== donor.id))}><Trash2 size={16} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Register Blood Donor</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" placeholder="Enter full name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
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
              <Form.Label>Phone Number</Form.Label>
              <Form.Control type="tel" placeholder="Enter phone number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Enter email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleAdd}>Register Donor</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
