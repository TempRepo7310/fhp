'use client';

import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Search, MapPin, Award, Heart } from 'lucide-react';

export default function PatientWebsiteHomePage() {
  const features = [
    { icon: Search, title: 'Find Hospitals', description: 'Search hospitals by location and specialization' },
    { icon: MapPin, title: 'Location Based', description: 'Get hospitals near you with directions' },
    { icon: Award, title: 'Verified Ratings', description: 'Read verified patient reviews and ratings' },
    { icon: Heart, title: 'Health Insights', description: 'Get health tips and treatment information' },
  ];

  return (
    <Container fluid className="py-5">
      {/* Hero Section */}
      <Row className="mb-5 py-5 bg-light rounded">
        <Col lg={8} className="mx-auto text-center">
          <h1 className="display-4 mb-3">🏥 Find the Right Healthcare</h1>
          <p className="lead mb-4">Search, compare, and connect with the best hospitals in your area</p>
          <div className="input-group mb-3" style={{ maxWidth: '500px', margin: '0 auto' }}>
            <input type="text" className="form-control" placeholder="Search hospitals, doctors, treatments..." />
            <Button variant="primary"><Search size={18} /> Search</Button>
          </div>
        </Col>
      </Row>

      {/* Features */}
      <Row className="mb-5">
        <Col><h2 className="mb-4">Why Choose Us?</h2></Col>
      </Row>
      <Row>
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <Col md={6} lg={3} key={idx} className="mb-4">
              <Card className="text-center shadow-sm h-100">
                <Card.Body>
                  <Icon size={40} className="mb-3 text-primary" />
                  <h5>{feature.title}</h5>
                  <p className="text-muted small">{feature.description}</p>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Popular Hospitals */}
      <Row className="mt-5">
        <Col><h2 className="mb-4">Popular Hospitals</h2></Col>
      </Row>
      <Row>
        {[
          { name: 'Apollo Hospitals', location: 'Delhi, Mumbai, Bangalore', rating: 4.7 },
          { name: 'Max Healthcare', location: 'Delhi, NCR', rating: 4.4 },
          { name: 'Fortis Hospital', location: 'Pan India', rating: 4.6 },
        ].map((hospital, idx) => (
          <Col md={6} lg={4} key={idx} className="mb-4">
            <Card className="shadow-sm">
              <Card.Body>
                <h5>{hospital.name}</h5>
                <p className="text-muted">{hospital.location}</p>
                <div className="mb-3">⭐ {hospital.rating} Rating</div>
                <Button variant="outline-primary" className="w-100">View Details</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
