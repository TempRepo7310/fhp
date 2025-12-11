'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, ProgressBar } from 'react-bootstrap';
import { Upload, CheckCircle, AlertCircle } from 'lucide-react';

export default function BulkUploadTreatmentsPage() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) {
      alert('Please select a file');
      return;
    }

    setUploading(true);
    // Simulate upload progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 30;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setProgress(100);
        setUploading(false);
        setResults({ success: 145, failed: 5, total: 150 });
      } else {
        setProgress(Math.floor(currentProgress));
      }
    }, 200);
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">📤 Bulk Upload Treatments</h1></Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <Form>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Select CSV/Excel File</Form.Label>
                  <Form.Control type="file" accept=".csv,.xlsx,.xls" onChange={handleFileChange} />
                  <Form.Text className="text-muted">Upload a CSV or Excel file with treatment data</Form.Text>
                </Form.Group>

                {uploading && (
                  <Form.Group className="mb-4">
                    <Form.Label>Upload Progress</Form.Label>
                    <ProgressBar now={progress} label={`${progress}%`} />
                  </Form.Group>
                )}

                {results && (
                  <Alert variant="success" className="mb-4">
                    <CheckCircle size={20} className="me-2 d-inline" />
                    <strong>Upload Complete!</strong>
                    <div className="mt-2">
                      <p className="mb-1">✓ Successfully imported: {results.success} treatments</p>
                      <p className="mb-0">✗ Failed: {results.failed} treatments</p>
                    </div>
                  </Alert>
                )}

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Button variant="secondary" type="button">Download Template</Button>
                  <Button variant="primary" type="button" onClick={handleUpload} disabled={uploading || !file}>
                    <Upload size={18} className="me-2" />Upload File
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col lg={8}>
          <Card className="shadow-sm">
            <Card.Header>
              <Card.Title className="mb-0">File Format Guide</Card.Title>
            </Card.Header>
            <Card.Body>
              <p>Your CSV file should contain the following columns:</p>
              <code className="d-block bg-light p-3 rounded">
                Treatment Name | Description | Category | Cost | Duration
              </code>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
