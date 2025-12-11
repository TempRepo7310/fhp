'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { MapPin, Phone, Award } from 'lucide-react';

export default function HospitalListingsPage() {
  const [hospitals] = useState([
    { id: 1, name: 'Apollo Hospitals', city: 'Delhi', state: 'NCR', rating: 4.7, beds: 500, specializations: ['Cardiology', 'Orthopedics'], phone: '1860-500-1066' },
    { id: 2, name: 'Max Healthcare', city: 'Gurgaon', state: 'Haryana', rating: 4.4, beds: 350, specializations: ['Pediatrics', 'Oncology'], phone: '1860-500-8000' },
    { id: 3, name: 'Fortis Hospital', city: 'Bangalore', state: 'Karnataka', rating: 4.6, beds: 450, specializations: ['Neurology', 'ENT'], phone: '1860-500-1066' },
    { id: 4, name: 'Narayana Health', city: 'Pune', state: 'Maharashtra', rating: 4.3, beds: 300, specializations: ['Cardiac', 'Gastro'], phone: '1860-500-1066' },
  ]);

  const [filters, setFilters] = useState({ city: '', minRating: 0 });

  const filtered = hospitals.filter(h => 
    (!filters.city || h.city.includes(filters.city)) && 
    h.rating >= filters.minRating
  );

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">🏥 Hospital Listings</h1></Col>
      </Row>

      {/* Filters */}
      <Row className="mb-4">
        <Col md={6} lg={4} className="mb-3">
          <Form.Group>
            <Form.Label>Filter by City</Form.Label>
            <Form.Control type="text" placeholder="e.g., Delhi, Bangalore" value={filters.city} onChange={(e) => setFilters({ ...filters, city: e.target.value })} />
          </Form.Group>
        </Col>
        <Col md={6} lg={4} className="mb-3">
          <Form.Group>
            <Form.Label>Minimum Rating</Form.Label>
            <Form.Select value={filters.minRating} onChange={(e) => setFilters({ ...filters, minRating: parseFloat(e.target.value) })}>
              <option value="0">All Ratings</option>
              <option value="3">3★ & Above</option>
              <option value="4">4★ & Above</option>
              <option value="4.5">4.5★ & Above</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {/* Hospital Cards */}
      <Row>
        {filtered.map((hospital) => (
          <Col md={6} lg={4} key={hospital.id} className="mb-4">
            <Card className="shadow-sm h-100">
              <Card.Body>
                <h5 className="mb-2">{hospital.name}</h5>
                <div className="mb-3">
                  <MapPin size={16} className="me-2 text-secondary" />
                  <span className="small">{hospital.city}, {hospital.state}</span>
                </div>
                <div className="mb-3">
                  <Award size={16} className="me-2 text-warning" />
                  <strong>{hospital.rating}</strong> Rating
                </div>
                <p className="text-muted small">🛏️ {hospital.beds} Beds</p>
                <p className="text-muted small">Specializations: {hospital.specializations.join(', ')}</p>
                <div className="mt-3 d-flex gap-2">
                  <Button variant="primary" size="sm" className="flex-grow-1">View Details</Button>
                  <Button variant="outline-secondary" size="sm" className="flex-grow-1"><Phone size={14} /></Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
