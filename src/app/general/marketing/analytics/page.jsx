'use client';

import { Container, Row, Col, Card } from 'react-bootstrap';
import { Users, TrendingUp, Eye, Share2 } from 'lucide-react';

export default function CampaignAnalyticsPage() {
  const stats = [
    { label: 'Total Impressions', value: '145,320', icon: Eye, color: 'info' },
    { label: 'Total Clicks', value: '12,543', icon: TrendingUp, color: 'success' },
    { label: 'Conversions', value: '856', icon: Users, color: 'primary' },
    { label: 'Engagement Rate', value: '8.65%', icon: Share2, color: 'warning' },
  ];

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">📈 Campaign Analytics</h1></Col>
      </Row>

      <Row className="mb-5">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Col md={6} lg={3} key={idx} className="mb-4">
              <Card className="shadow-sm border-0">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <p className="text-muted small mb-2">{stat.label}</p>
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
              <Card.Title className="mb-0">Top Campaigns</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="list-group">
                {[
                  { name: 'Summer Health Promo', clicks: 3240, rate: 12.5 },
                  { name: 'Dental Services', clicks: 2890, rate: 11.2 },
                  { name: 'Heart Care Awareness', clicks: 2450, rate: 9.8 },
                  { name: 'Pediatric Services', clicks: 1980, rate: 7.9 },
                ].map((campaign, idx) => (
                  <div key={idx} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="mb-1">{campaign.name}</h6>
                      <small className="text-muted">{campaign.clicks} clicks</small>
                    </div>
                    <span className="badge bg-primary">{campaign.rate}%</span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6}>
          <Card className="shadow-sm">
            <Card.Header>
              <Card.Title className="mb-0">Traffic by Source</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="list-group">
                {[
                  { source: 'Google Ads', traffic: 45000, percentage: 45 },
                  { source: 'Facebook', traffic: 32000, percentage: 32 },
                  { source: 'Instagram', traffic: 15000, percentage: 15 },
                  { source: 'Others', traffic: 8000, percentage: 8 },
                ].map((item, idx) => (
                  <div key={idx} className="list-group-item">
                    <div className="d-flex justify-content-between mb-2">
                      <span>{item.source}</span>
                      <strong>{item.traffic.toLocaleString()}</strong>
                    </div>
                    <div className="progress" style={{ height: '8px' }}>
                      <div className="progress-bar" style={{ width: `${item.percentage}%` }}></div>
                    </div>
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
