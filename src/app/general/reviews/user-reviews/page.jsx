'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import { Plus, Edit2, Trash2, Star } from 'lucide-react';

export default function UserReviewsPage() {
  const [reviews, setReviews] = useState([
    { id: 1, patientName: 'Rajesh Kumar', hospitalName: 'Apollo Hospitals', rating: 5, comment: 'Excellent treatment and staff', date: '2025-01-10' },
    { id: 2, patientName: 'Priya Singh', hospitalName: 'Max Healthcare', rating: 4, comment: 'Good facilities, waiting time was long', date: '2025-01-08' },
    { id: 3, patientName: 'Amit Verma', hospitalName: 'Fortis Hospital', rating: 4, comment: 'Very professional doctors', date: '2025-01-05' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ patientName: '', hospitalName: '', rating: 5, comment: '' });

  const handleAdd = () => {
    if (formData.patientName && formData.hospitalName) {
      setReviews([...reviews, {
        id: Date.now(),
        patientName: formData.patientName,
        hospitalName: formData.hospitalName,
        rating: parseInt(formData.rating),
        comment: formData.comment,
        date: new Date().toISOString().split('T')[0],
      }]);
      setFormData({ patientName: '', hospitalName: '', rating: 5, comment: '' });
      setShowModal(false);
    }
  };

  const renderStars = (rating) => (
    <span>
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={14} className={i < rating ? 'text-warning' : 'text-muted'} fill={i < rating ? 'currentColor' : 'none'} style={{ display: 'inline', marginRight: '2px' }} />
      ))}
    </span>
  );

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">⭐ User Reviews</h1></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus size={18} className="me-2" /> Add Review</Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Hospital</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review.id}>
                  <td>{review.patientName}</td>
                  <td>{review.hospitalName}</td>
                  <td>{renderStars(review.rating)}</td>
                  <td>{review.comment}</td>
                  <td>{review.date}</td>
                  <td>
                    <Button variant="warning" size="sm" className="me-2"><Edit2 size={16} /></Button>
                    <Button variant="danger" size="sm" onClick={() => setReviews(reviews.filter(r => r.id !== review.id))}><Trash2 size={16} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Review</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Patient Name</Form.Label>
              <Form.Control type="text" placeholder="Enter patient name" value={formData.patientName} onChange={(e) => setFormData({ ...formData, patientName: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Hospital Name</Form.Label>
              <Form.Control type="text" placeholder="Enter hospital name" value={formData.hospitalName} onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Rating</Form.Label>
              <Form.Select value={formData.rating} onChange={(e) => setFormData({ ...formData, rating: e.target.value })}>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Comment</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Enter review comment" value={formData.comment} onChange={(e) => setFormData({ ...formData, comment: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleAdd}>Add Review</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
