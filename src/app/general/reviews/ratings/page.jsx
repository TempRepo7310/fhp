'use client';

import { Container, Row, Col, Card } from 'react-bootstrap';
import { Star } from 'lucide-react';

export default function RatingsPage() {
  const ratingData = [
    { hospitalName: 'Apollo Hospitals', avgRating: 4.7, totalReviews: 324, rating5: 280, rating4: 40, rating3: 4 },
    { hospitalName: 'Max Healthcare', avgRating: 4.4, totalReviews: 287, rating5: 215, rating4: 65, rating3: 7 },
    { hospitalName: 'Fortis Hospital', avgRating: 4.6, totalReviews: 192, rating5: 165, rating4: 25, rating3: 2 },
    { hospitalName: 'Narayana Health', avgRating: 4.3, totalReviews: 156, rating5: 110, rating4: 40, rating3: 6 },
  ];

  const renderStars = (rating) => (
    <span>
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={16} className={i < Math.floor(rating) ? 'text-warning' : 'text-muted'} fill={i < Math.floor(rating) ? 'currentColor' : 'none'} style={{ display: 'inline', marginRight: '4px' }} />
      ))}
      <strong className="ms-2">{rating}</strong>
    </span>
  );

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">🌟 Hospital Ratings</h1></Col>
      </Row>

      <Row>
        {ratingData.map((hospital, idx) => (
          <Col lg={6} key={idx} className="mb-4">
            <Card className="shadow-sm h-100">
              <Card.Body>
                <h5 className="mb-3">{hospital.hospitalName}</h5>
                <div className="mb-3">
                  {renderStars(hospital.avgRating)}
                </div>
                <p className="text-muted">Based on {hospital.totalReviews} reviews</p>
                <div className="mt-4">
                  {[
                    { stars: 5, count: hospital.rating5 },
                    { stars: 4, count: hospital.rating4 },
                    { stars: 3, count: hospital.rating3 },
                  ].map((rating) => (
                    <div key={rating.stars} className="d-flex align-items-center mb-2">
                      <span className="me-2" style={{ minWidth: '60px' }}>{rating.stars} Star</span>
                      <div className="progress flex-grow-1" style={{ height: '8px' }}>
                        <div className="progress-bar bg-warning" style={{ width: `${(rating.count / hospital.totalReviews) * 100}%` }}></div>
                      </div>
                      <span className="ms-2" style={{ minWidth: '40px', textAlign: 'right' }}>{rating.count}</span>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
