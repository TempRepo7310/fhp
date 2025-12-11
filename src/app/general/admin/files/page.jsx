'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge } from 'react-bootstrap';
import { Trash2, Download, Eye } from 'lucide-react';

export default function FilesPage() {
  const [files, setFiles] = useState([
    { id: 1, name: 'Hospital-Logo.png', size: '2.5 MB', type: 'image/png', uploaded: '2025-01-15', status: 'active' },
    { id: 2, name: 'Patient-Form.pdf', size: '1.8 MB', type: 'application/pdf', uploaded: '2025-01-14', status: 'active' },
    { id: 3, name: 'Medical-Reports.docx', size: '3.2 MB', type: 'application/msword', uploaded: '2025-01-13', status: 'archived' },
    { id: 4, name: 'Certificates.zip', size: '5.1 MB', type: 'application/zip', uploaded: '2025-01-12', status: 'active' },
  ]);

  const getFileIcon = (type) => {
    if (type.includes('image')) return '🖼️';
    if (type.includes('pdf')) return '📄';
    if (type.includes('word')) return '📝';
    if (type.includes('zip')) return '📦';
    return '📎';
  };

  return (
    <Container fluid className=\"py-5\">
      <Row className=\"mb-4\">
        <Col><h1 className=\"mb-4\">📁 File Management</h1></Col>
      </Row>

      <Row className=\"mb-4\">
        <Col md={6} lg={3}>
          <Card className=\"shadow-sm text-center\">
            <Card.Body>
              <h3>24</h3>
              <p className=\"text-muted mb-0\">Total Files</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className=\"shadow-sm text-center\">
            <Card.Body>
              <h3>12.6 GB</h3>
              <p className=\"text-muted mb-0\">Storage Used</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className=\"shadow-sm text-center\">
            <Card.Body>
              <h3>50 GB</h3>
              <p className=\"text-muted mb-0\">Storage Limit</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3}>
          <Card className=\"shadow-sm text-center\">
            <Card.Body>
              <h3>25%</h3>
              <p className=\"text-muted mb-0\">Used</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className=\"shadow-sm\">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>File Name</th>
                <th>Type</th>
                <th>Size</th>
                <th>Uploaded</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file) => (
                <tr key={file.id}>
                  <td>{getFileIcon(file.type)} {file.name}</td>
                  <td><small className=\"text-muted\">{file.type}</small></td>
                  <td>{file.size}</td>
                  <td><small className=\"text-muted\">{file.uploaded}</small></td>
                  <td><Badge bg={file.status === 'active' ? 'success' : 'warning'}>{file.status.toUpperCase()}</Badge></td>
                  <td>
                    <Button variant=\"info\" size=\"sm\" className=\"me-2\" title=\"View\"><Eye size={14} /></Button>
                    <Button variant=\"primary\" size=\"sm\" className=\"me-2\" title=\"Download\"><Download size={14} /></Button>
                    <Button variant=\"danger\" size=\"sm\" onClick={() => setFiles(files.filter(f => f.id !== file.id))}><Trash2 size={14} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
}
