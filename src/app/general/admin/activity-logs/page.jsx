'use client';

import { Container, Row, Col, Card, Table, Badge, Form } from 'react-bootstrap';
import { Filter } from 'lucide-react';

export default function ActivityLogsPage() {
  const logs = [
    { id: 1, user: 'admin@hospital.com', action: 'Hospital Created', resource: 'Apollo Hospitals', timestamp: '2025-01-16 14:30:45', status: 'success' },
    { id: 2, user: 'doctor@hospital.com', action: 'Appointment Booked', resource: 'APT-001', timestamp: '2025-01-16 14:25:20', status: 'success' },
    { id: 3, user: 'staff@hospital.com', action: 'Patient Updated', resource: 'PAT-456', timestamp: '2025-01-16 14:15:10', status: 'success' },
    { id: 4, user: 'admin@hospital.com', action: 'User Deleted', resource: 'USER-123', timestamp: '2025-01-16 14:05:00', status: 'warning' },
    { id: 5, user: 'doctor@hospital.com', action: 'Prescription Created', resource: 'RX-789', timestamp: '2025-01-16 13:50:30', status: 'success' },
  ];

  return (
    <Container fluid className=\"py-5\">
      <Row className=\"mb-4\">
        <Col><h1 className=\"mb-4\">📝 Activity Logs</h1></Col>
      </Row>

      <Row className=\"mb-4\">
        <Col md={6} lg={3}>
          <Form.Group>
            <Form.Label className=\"small\">Filter by Action</Form.Label>
            <Form.Select size=\"sm\">
              <option>All Actions</option>
              <option>Created</option>
              <option>Updated</option>
              <option>Deleted</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6} lg={3}>
          <Form.Group>
            <Form.Label className=\"small\">Filter by Status</Form.Label>
            <Form.Select size=\"sm\">
              <option>All Status</option>
              <option>Success</option>
              <option>Warning</option>
              <option>Error</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Card className=\"shadow-sm\">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Resource</th>
                <th>Timestamp</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td><small>{log.user}</small></td>
                  <td>{log.action}</td>
                  <td><code>{log.resource}</code></td>
                  <td><small className=\"text-muted\">{log.timestamp}</small></td>
                  <td><Badge bg={log.status === 'success' ? 'success' : 'warning'}>{log.status.toUpperCase()}</Badge></td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
}
