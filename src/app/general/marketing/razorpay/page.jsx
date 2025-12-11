'use client';

import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { AlertCircle, CheckCircle } from 'lucide-react';

export default function RazorpayIntegrationPage() {
  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">💳 Razorpay Integration</h1></Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="shadow-sm mb-4">
            <Card.Header>
              <Card.Title className="mb-0">Payment Gateway Configuration</Card.Title>
            </Card.Header>
            <Card.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>API Key</Form.Label>
                  <Form.Control type="password" placeholder="Enter your Razorpay API Key" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>API Secret</Form.Label>
                  <Form.Control type="password" placeholder="Enter your Razorpay API Secret" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Check type="checkbox" label="Enable Test Mode" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Check type="checkbox" label="Enable Recurring Payments" />
                </Form.Group>
                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Button variant="secondary" type="button">Cancel</Button>
                  <Button variant="primary" type="button">Test Connection</Button>
                  <Button variant="success" type="button">Save Configuration</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          <Card className="shadow-sm">
            <Card.Header>
              <Card.Title className="mb-0">Integration Status</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <CheckCircle size={24} className="text-success me-3" />
                <div>
                  <p className="mb-0"><strong>API Connection</strong></p>
                  <small className="text-muted">Successfully connected to Razorpay</small>
                </div>
              </div>
              <div className="d-flex align-items-center mb-3">
                <AlertCircle size={24} className="text-warning me-3" />
                <div>
                  <p className="mb-0"><strong>Test Transactions</strong></p>
                  <small className="text-muted">Pending: Please run test transactions</small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
