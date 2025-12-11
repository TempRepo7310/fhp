'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import { Download, Plus, Trash2, RotateCw } from 'lucide-react';

export default function BackupManagerPage() {
  const [backups, setBackups] = useState([
    { id: 1, name: 'Daily Backup - Jan 16', size: '2.5 GB', date: '2025-01-16 02:00:00', status: 'completed' },
    { id: 2, name: 'Daily Backup - Jan 15', size: '2.4 GB', date: '2025-01-15 02:00:00', status: 'completed' },
    { id: 3, name: 'Weekly Backup - Jan 12', size: '3.1 GB', date: '2025-01-12 00:00:00', status: 'completed' },
  ]);

  const [showModal, setShowModal] = useState(false);

  const handleBackup = () => {
    setShowModal(false);
    setBackups([{ id: Date.now(), name: 'Manual Backup', size: '0 B', date: new Date().toISOString(), status: 'processing' }, ...backups]);
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">💾 Backup Manager</h1></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus size={18} className="me-2" /> Create Backup</Button>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6} lg={3}>
          <Card className="shadow-sm text-center">
            <Card.Body>
              <p className="text-muted mb-2">Last Backup</p>
              <h5 className="mb-0">Today 02:00</h5>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm text-center">
            <Card.Body>
              <p className="text-muted mb-2">Total Backups</p>
              <h5 className="mb-0">{backups.length}</h5>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm text-center">
            <Card.Body>
              <p className="text-muted mb-2">Total Size</p>
              <h5 className="mb-0">8 GB</h5>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className="shadow-sm text-center">
            <Card.Body>
              <p className="text-muted mb-2">Auto Backup</p>
              <h5 className="mb-0">Daily</h5>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Backup Name</th>
                <th>Size</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {backups.map((backup) => (
                <tr key={backup.id}>
                  <td>{backup.name}</td>
                  <td>{backup.size}</td>
                  <td><small className="text-muted">{backup.date}</small></td>
                  <td><Badge bg={backup.status === 'completed' ? 'success' : 'warning'}>{backup.status.toUpperCase()}</Badge></td>
                  <td>
                    <Button variant="info" size="sm" className="me-2" disabled={backup.status !== 'completed'}><Download size={16} /></Button>
                    <Button variant="primary" size="sm" className="me-2" disabled={backup.status !== 'completed'}><RotateCw size={16} /></Button>
                    <Button variant="danger" size="sm" onClick={() => setBackups(backups.filter(b => b.id !== backup.id))}><Trash2 size={16} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create Backup</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Backup Name</Form.Label>
              <Form.Control type="text" placeholder="e.g., Manual Backup - Jan 16" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Check type="checkbox" label="Include database" defaultChecked />
              <Form.Check type="checkbox" label="Include file storage" defaultChecked />
              <Form.Check type="checkbox" label="Include configuration" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleBackup}>Start Backup</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
