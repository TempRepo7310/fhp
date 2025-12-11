'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function CertificationsPage() {
  const [certifications, setCertifications] = useState([
    { id: 1, name: 'ISO 9001:2015', issuer: 'International Standards Organization', expiryDate: '2026-06-30', status: 'active' },
    { id: 2, name: 'NABH Accreditation', issuer: 'Quality Council of India', expiryDate: '2025-12-31', status: 'expiring' },
    { id: 3, name: 'NQASS Certification', issuer: 'Ministry of Health', expiryDate: '2027-03-15', status: 'active' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', issuer: '', expiryDate: '' });

  const handleAdd = () => {
    if (formData.name && formData.issuer) {
      setCertifications([...certifications, {
        id: Date.now(),
        name: formData.name,
        issuer: formData.issuer,
        expiryDate: formData.expiryDate,
        status: 'active',
      }]);
      setFormData({ name: '', issuer: '', expiryDate: '' });
      setShowModal(false);
    }
  };

  const handleDelete = (id) => {
    setCertifications(certifications.filter(c => c.id !== id));
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">📜 Hospital Certifications</h1></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus size={18} className="me-2" /> Add Certification</Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Certification Name</th>
                <th>Issuer</th>
                <th>Expiry Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {certifications.map((cert) => (
                <tr key={cert.id}>
                  <td>{cert.name}</td>
                  <td>{cert.issuer}</td>
                  <td>{cert.expiryDate}</td>
                  <td>
                    <Badge bg={cert.status === 'active' ? 'success' : 'warning'}>
                      {cert.status.charAt(0).toUpperCase() + cert.status.slice(1)}
                    </Badge>
                  </td>
                  <td>
                    <Button variant="warning" size="sm" className="me-2"><Edit2 size={16} /></Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(cert.id)}><Trash2 size={16} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Certification</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Certification Name</Form.Label>
              <Form.Control type="text" placeholder="e.g., ISO 9001:2015" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Issuer Organization</Form.Label>
              <Form.Control type="text" placeholder="e.g., International Standards Organization" value={formData.issuer} onChange={(e) => setFormData({ ...formData, issuer: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Expiry Date</Form.Label>
              <Form.Control type="date" value={formData.expiryDate} onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleAdd}>Add Certification</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
