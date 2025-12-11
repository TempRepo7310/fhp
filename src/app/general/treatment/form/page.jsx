'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';

export default function TreatmentFormPage() {
  const [formData, setFormData] = useState({
    treatmentName: '',
    description: '',
    category: '',
    cost: '',
    duration: '',
    requirements: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Treatment added successfully!');
    setFormData({ treatmentName: '', description: '', category: '', cost: '', duration: '', requirements: '' });
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">📋 Add New Treatment</h1></Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Treatment Name</Form.Label>
                  <Form.Control type="text" name="treatmentName" placeholder="Enter treatment name" value={formData.treatmentName} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control as="textarea" rows={4} name="description" placeholder="Treatment description" value={formData.description} onChange={handleChange} />
                </Form.Group>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Category</Form.Label>
                      <Form.Select name="category" value={formData.category} onChange={handleChange}>
                        <option>Select Category</option>
                        <option>Dental</option>
                        <option>Orthopedics</option>
                        <option>Cardiology</option>
                        <option>Neurology</option>
                        <option>Oncology</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Cost (₹)</Form.Label>
                      <Form.Control type="number" name="cost" placeholder="0" value={formData.cost} onChange={handleChange} />
                    </Form.Group>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Duration (Days)</Form.Label>
                      <Form.Control type="number" name="duration" placeholder="0" value={formData.duration} onChange={handleChange} />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Requirements</Form.Label>
                      <Form.Control type="text" name="requirements" placeholder="e.g., Lab tests, X-rays" value={formData.requirements} onChange={handleChange} />
                    </Form.Group>
                  </Col>
                </Row>
                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Button variant="secondary" type="button">Cancel</Button>
                  <Button variant="primary" type="submit">Save Treatment</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
