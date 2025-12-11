'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

export default function FinanceSettingsPage() {
  const [settings, setSettings] = useState({
    taxRate: 18,
    discountAllowed: true,
    maxDiscount: 50,
    invoicePrefix: 'INV',
    paymentTerms: 'Net 30',
    currency: 'INR',
    bankName: 'State Bank of India',
    accountNumber: 'XXXX XXXX XXXX 5678',
  });

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setSettings({ ...settings, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Finance settings saved successfully!');
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">💰 Finance Settings</h1></Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Currency</Form.Label>
                  <Form.Select name="currency" value={settings.currency} onChange={handleChange}>
                    <option>INR</option>
                    <option>USD</option>
                    <option>EUR</option>
                  </Form.Select>
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Tax Rate (%)</Form.Label>
                      <Form.Control type="number" name="taxRate" value={settings.taxRate} onChange={handleChange} step="0.01" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Invoice Prefix</Form.Label>
                      <Form.Control type="text" name="invoicePrefix" value={settings.invoicePrefix} onChange={handleChange} />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Check type="checkbox" name="discountAllowed" label="Allow Discounts" checked={settings.discountAllowed} onChange={handleChange} />
                </Form.Group>

                {settings.discountAllowed && (
                  <Form.Group className="mb-3">
                    <Form.Label>Maximum Discount (%)</Form.Label>
                    <Form.Control type="number" name="maxDiscount" value={settings.maxDiscount} onChange={handleChange} />
                  </Form.Group>
                )}

                <Form.Group className="mb-3">
                  <Form.Label>Payment Terms</Form.Label>
                  <Form.Select name="paymentTerms" value={settings.paymentTerms} onChange={handleChange}>
                    <option>Immediate</option>
                    <option>Net 15</option>
                    <option>Net 30</option>
                    <option>Net 45</option>
                    <option>Net 60</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Bank Name</Form.Label>
                  <Form.Control type="text" name="bankName" value={settings.bankName} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Bank Account Number</Form.Label>
                  <Form.Control type="text" name="accountNumber" value={settings.accountNumber} onChange={handleChange} />
                </Form.Group>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Button variant="secondary" type="button">Cancel</Button>
                  <Button variant="primary" type="submit">Save Settings</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
