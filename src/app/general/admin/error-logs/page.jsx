'use client';

import { Container, Row, Col, Card, Table, Badge } from 'react-bootstrap';
import { AlertCircle } from 'lucide-react';

export default function ErrorLogsPage() {
  const errors = [
    { id: 1, code: 500, message: 'Internal Server Error', endpoint: '/api/hospitals', timestamp: '2025-01-16 14:30:45', severity: 'critical' },
    { id: 2, code: 404, message: 'Resource Not Found', endpoint: '/api/doctors/invalid', timestamp: '2025-01-16 14:25:20', severity: 'low' },
    { id: 3, code: 403, message: 'Access Forbidden', endpoint: '/api/admin/settings', timestamp: '2025-01-16 14:15:10', severity: 'high' },
    { id: 4, code: 400, message: 'Bad Request', endpoint: '/api/treatments', timestamp: '2025-01-16 14:05:00', severity: 'medium' },
    { id: 5, code: 503, message: 'Service Unavailable', endpoint: '/api/database', timestamp: '2025-01-16 13:50:30', severity: 'critical' },
  ];

  const getSeverityColor = (severity) => {
    return severity === 'critical' ? 'danger' : severity === 'high' ? 'warning' : severity === 'medium' ? 'info' : 'secondary';
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">⚠️ Error Logs</h1></Col>
      </Row>

      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <h3 className="text-danger">5</h3>
              <p className="text-muted mb-0">Critical Errors</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <h3 className="text-warning">3</h3>
              <p className="text-muted mb-0">Warnings</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <h3 className="text-info">12</h3>
              <p className="text-muted mb-0">Total Today</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <h3 className="text-success">94.5%</h3>
              <p className="text-muted mb-0">Uptime</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Code</th>
                <th>Message</th>
                <th>Endpoint</th>
                <th>Timestamp</th>
                <th>Severity</th>
              </tr>
            </thead>
            <tbody>
              {errors.map((error) => (
                <tr key={error.id}>
                  <td><Badge bg="light" text="dark">{error.code}</Badge></td>
                  <td><AlertCircle size={16} className="me-2 d-inline text-danger" />{error.message}</td>
                  <td><code className="small">{error.endpoint}</code></td>
                  <td><small className="text-muted">{error.timestamp}</small></td>
                  <td><Badge bg={getSeverityColor(error.severity)}>{error.severity.toUpperCase()}</Badge></td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
}
