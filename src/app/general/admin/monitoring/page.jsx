'use client';

import { Container, Row, Col, Card } from 'react-bootstrap';
import { Activity, Cpu, HardDrive, Zap } from 'lucide-react';

export default function SystemMonitoringPage() {
  const metrics = [
    { label: 'CPU Usage', value: '45%', icon: Cpu, color: 'info', status: 'healthy' },
    { label: 'Memory Usage', value: '68%', icon: Activity, color: 'warning', status: 'moderate' },
    { label: 'Disk Space', value: '62%', icon: HardDrive, color: 'info', status: 'healthy' },
    { label: 'Network Traffic', value: '125 Mbps', icon: Zap, color: 'success', status: 'healthy' },
  ];

  const services = [
    { name: 'Database Server', status: 'running', uptime: '99.8%' },
    { name: 'API Server', status: 'running', uptime: '99.95%' },
    { name: 'Cache Server', status: 'running', uptime: '100%' },
    { name: 'Mail Server', status: 'running', uptime: '99.5%' },
  ];

  return (
    <Container fluid className=\"py-5\">
      <Row className=\"mb-4\">
        <Col><h1 className=\"mb-4\">🖥️ System Monitoring</h1></Col>
      </Row>

      <Row className=\"mb-5\">
        {metrics.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <Col md={6} lg={3} key={idx} className=\"mb-4\">
              <Card className=\"shadow-sm border-0\">
                <Card.Body>
                  <div className=\"d-flex justify-content-between align-items-start mb-3\">
                    <div>
                      <p className=\"text-muted mb-2 small\">{metric.label}</p>
                      <h4 className=\"mb-0\">{metric.value}</h4>
                    </div>
                    <Icon size={32} className={`text-${metric.color}`} />
                  </div>
                  <div className=\"progress\" style={{ height: '6px' }}>
                    <div className={`progress-bar bg-${metric.color}`} style={{ width: metric.value }}></div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      <Row>
        <Col lg={6}>
          <Card className=\"shadow-sm\">
            <Card.Header>
              <Card.Title className=\"mb-0\">Service Status</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className=\"list-group\">
                {services.map((service, idx) => (
                  <div key={idx} className=\"list-group-item d-flex justify-content-between align-items-center\">
                    <div>
                      <h6 className=\"mb-1\">{service.name}</h6>
                      <small className=\"text-muted\">Uptime: {service.uptime}</small>
                    </div>
                    <span className=\"badge bg-success\">{service.status.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6}>
          <Card className=\"shadow-sm\">
            <Card.Header>
              <Card.Title className=\"mb-0\">System Info</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className=\"mb-3\">
                <p className=\"text-muted mb-1\">Server OS</p>
                <h6>Ubuntu 22.04 LTS</h6>
              </div>
              <div className=\"mb-3\">
                <p className=\"text-muted mb-1\">Node Version</p>
                <h6>Node.js v18.16.0</h6>
              </div>
              <div className=\"mb-3\">
                <p className=\"text-muted mb-1\">Database</p>
                <h6>PostgreSQL 15.2</h6>
              </div>
              <div>
                <p className=\"text-muted mb-1\">Last Reboot</p>
                <h6>45 days ago</h6>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
