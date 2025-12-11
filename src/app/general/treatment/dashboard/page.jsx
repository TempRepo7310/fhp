'use client';

import { Container, Row, Col, Card } from 'react-bootstrap';
import { Users, TrendingUp, DollarSign, Activity } from 'lucide-react';

export default function TreatmentDashboardPage() {
  const stats = [
    { title: 'Total Treatments', value: '156', icon: Activity, color: 'primary' },
    { title: 'Active Treatments', value: '142', icon: TrendingUp, color: 'success' },
    { title: 'Total Revenue', value: '₹45,67,800', icon: DollarSign, color: 'warning' },
    { title: 'Patient Count', value: '2,340', icon: Users, color: 'info' },
  ];

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">📈 Treatment Dashboard</h1></Col>
      </Row>

      <Row className="mb-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Col md={6} lg={3} key={idx} className="mb-4">
              <Card className="shadow-sm border-0">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <p className="text-muted mb-2">{stat.title}</p>
                      <h3 className="mb-0">{stat.value}</h3>
                    </div>
                    <Icon size={32} className={`text-${stat.color}`} />
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      <Row>
        <Col lg={6}>
          <Card className="shadow-sm">
            <Card.Header>
              <Card.Title className="mb-0">Top Treatments by Revenue</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="list-group">
                {[
                  { name: 'Knee Replacement', revenue: '₹12,45,000' },
                  { name: 'Cardiac Bypass', revenue: '₹10,80,000' },
                  { name: 'Dental Implant', revenue: '₹5,60,000' },
                  { name: 'Cataract Surgery', revenue: '₹4,32,000' },
                ].map((item, idx) => (
                  <div key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                    <span>{item.name}</span>
                    <strong>{item.revenue}</strong>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6}>
          <Card className="shadow-sm">
            <Card.Header>
              <Card.Title className="mb-0">Treatment Categories</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="list-group">
                {[
                  { category: 'Orthopedics', count: 34 },
                  { category: 'Cardiology', count: 28 },
                  { category: 'Neurology', count: 22 },
                  { category: 'Oncology', count: 18 },
                ].map((item, idx) => (
                  <div key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                    <span>{item.category}</span>
                    <span className="badge bg-primary">{item.count}</span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
