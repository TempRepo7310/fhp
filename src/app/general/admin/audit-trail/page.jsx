'use client';

import { Container, Row, Col, Card, Table, Badge, Form } from 'react-bootstrap';

export default function AuditTrailPage() {
  const auditLogs = [
    { id: 1, user: 'admin@hospital.com', action: 'User Login', resource: 'Authentication', timestamp: '2025-01-16 14:30:45', ipAddress: '192.168.1.100', status: 'success' },
    { id: 2, user: 'doctor@hospital.com', action: 'Hospital Update', resource: 'Apollo Hospitals', timestamp: '2025-01-16 14:25:20', ipAddress: '192.168.1.105', status: 'success' },
    { id: 3, user: 'staff@hospital.com', action: 'Report Generated', resource: 'Patient Report', timestamp: '2025-01-16 14:15:10', ipAddress: '192.168.1.110', status: 'success' },
    { id: 4, user: 'admin@hospital.com', action: 'Settings Modified', resource: 'System Settings', timestamp: '2025-01-16 14:05:00', ipAddress: '192.168.1.100', status: 'success' },
    { id: 5, user: 'doctor@hospital.com', action: 'Failed Login', resource: 'Authentication', timestamp: '2025-01-16 13:50:30', ipAddress: '192.168.1.105', status: 'failed' },
  ];

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">🔐 Audit Trail</h1></Col>
      </Row>

      <Row className="mb-4">
        <Col md={6} lg={4} className="mb-3">
          <Form.Group>
            <Form.Label className="small">Filter by User</Form.Label>
            <Form.Select size="sm">
              <option>All Users</option>
              <option>admin@hospital.com</option>
              <option>doctor@hospital.com</option>
              <option>staff@hospital.com</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6} lg={4} className="mb-3">
          <Form.Group>
            <Form.Label className="small">Filter by Action</Form.Label>
            <Form.Select size="sm">
              <option>All Actions</option>
              <option>Login</option>
              <option>Update</option>
              <option>Delete</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6} lg={4} className="mb-3">
          <Form.Group>
            <Form.Label className="small">Filter by Status</Form.Label>
            <Form.Select size="sm">
              <option>All Status</option>
              <option>Success</option>
              <option>Failed</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Resource</th>
                <th>Timestamp</th>
                <th>IP Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td><small>{log.user}</small></td>
                  <td>{log.action}</td>
                  <td><code className="small">{log.resource}</code></td>
                  <td><small className="text-muted">{log.timestamp}</small></td>
                  <td><small className="text-muted">{log.ipAddress}</small></td>
                  <td><Badge bg={log.status === 'success' ? 'success' : 'danger'}>{log.status.toUpperCase()}</Badge></td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
}
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLogs()
  }, [])

  async function fetchLogs() {
    try {
      const res = await fetch('/api/audit-logs')
      const data = await res.json()
      setLogs(data.logs || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DuplicateLayout>
      <div className='main-content'>
        <div className='row mb-4'>
          <div className='col-12'>
            <h2 className='fs-20 fw-bold'>Audit Trail</h2>
          </div>
        </div>

        {loading ? (
          <div className='alert alert-info'>Loading audit logs...</div>
        ) : logs.length === 0 ? (
          <div className='alert alert-warning'>No audit logs found</div>
        ) : (
          <div className='row'>
            <div className='col-12'>
              <div className='card'>
                <div className='card-body'>
                  <div className='table-responsive'>
                    <table className='table table-sm'>
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>User ID</th>
                          <th>Action</th>
                          <th>Entity Type</th>
                          <th>Entity ID</th>
                          <th>Timestamp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {logs.map(log => (
                          <tr key={log.id}>
                            <td>{log.id}</td>
                            <td>{log.user_id}</td>
                            <td><span className='badge bg-info'>{log.action}</span></td>
                            <td>{log.entity_type}</td>
                            <td>{log.entity_id || '-'}</td>
                            <td><small>{new Date(log.created_at).toLocaleString()}</small></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DuplicateLayout>
  )
}
