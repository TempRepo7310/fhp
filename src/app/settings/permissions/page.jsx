'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Table, Form, Button, Badge } from 'react-bootstrap';

export default function PermissionsSettingsPage() {
  const [roles, setRoles] = useState([
    { id: 1, name: 'Admin', description: 'Full system access', userCount: 2 },
    { id: 2, name: 'Doctor', description: 'Patient and appointment management', userCount: 15 },
    { id: 3, name: 'Nurse', description: 'Patient care and monitoring', userCount: 8 },
    { id: 4, name: 'Receptionist', description: 'Appointment and billing', userCount: 5 },
  ]);

  const [permissions] = useState([
    { id: 1, name: 'User Management', description: 'Create, read, update, delete users' },
    { id: 2, name: 'Patient Management', description: 'Manage patient records' },
    { id: 3, name: 'Appointment Management', description: 'Schedule and manage appointments' },
    { id: 4, name: 'Billing', description: 'Invoice and payment management' },
    { id: 5, name: 'Reports', description: 'View system and financial reports' },
    { id: 6, name: 'Settings', description: 'Configure system settings' },
  ]);

  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [rolePermissions, setRolePermissions] = useState({
    1: [1, 2, 3, 4, 5, 6],
    2: [2, 3, 5],
    3: [2, 3],
    4: [3, 4],
  });

  const [newRole, setNewRole] = useState('');

  const togglePermission = (roleId, permId) => {
    const current = rolePermissions[roleId] || [];
    if (current.includes(permId)) {
      setRolePermissions({ ...rolePermissions, [roleId]: current.filter((p) => p !== permId) });
    } else {
      setRolePermissions({ ...rolePermissions, [roleId]: [...current, permId] });
    }
  };

  const addRole = () => {
    if (newRole) {
      const newRoleObj = { id: Math.max(...roles.map((r) => r.id)) + 1, name: newRole, description: '', userCount: 0 };
      setRoles([...roles, newRoleObj]);
      setRolePermissions({ ...rolePermissions, [newRoleObj.id]: [] });
      setNewRole('');
    }
  };

  const deleteRole = (roleId) => {
    if (roleId !== 1) {
      setRoles(roles.filter((r) => r.id !== roleId));
      const newPerms = { ...rolePermissions };
      delete newPerms[roleId];
      setRolePermissions(newPerms);
    }
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">👥 Roles & Permissions</h1></Col>
      </Row>

      <Row className="mb-4">
        <Col lg={8}>
          <Card className="shadow-sm">
            <Card.Header>
              <Card.Title className="mb-0">Manage Roles</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="d-flex gap-2 mb-3">
                <Form.Control placeholder="Enter new role name" value={newRole} onChange={(e) => setNewRole(e.target.value)} style={{ maxWidth: '300px' }} />
                <Button variant="primary" onClick={addRole}>Add Role</Button>
              </div>

              <div className="list-group">
                {roles.map((role) => (
                  <div key={role.id} className="list-group-item d-flex justify-content-between align-items-center" style={{ cursor: 'pointer' }} onClick={() => setSelectedRole(role)}>
                    <div>
                      <h6 className="mb-1">{role.name}</h6>
                      <small className="text-muted">{role.description}</small>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <Badge bg="info">{role.userCount} users</Badge>
                      {role.id !== 1 && (
                        <Button variant="outline-danger" size="sm" onClick={() => deleteRole(role.id)}>Delete</Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {selectedRole && (
        <Row>
          <Col lg={8}>
            <Card className="shadow-sm">
              <Card.Header>
                <Card.Title className="mb-0">Permissions for {selectedRole.name}</Card.Title>
              </Card.Header>
              <Card.Body>
                <Table striped hover>
                  <thead>
                    <tr>
                      <th>Permission</th>
                      <th>Description</th>
                      <th>Assigned</th>
                    </tr>
                  </thead>
                  <tbody>
                    {permissions.map((perm) => (
                      <tr key={perm.id}>
                        <td>{perm.name}</td>
                        <td><small className="text-muted">{perm.description}</small></td>
                        <td>
                          <Form.Check
                            type="checkbox"
                            checked={(rolePermissions[selectedRole.id] || []).includes(perm.id)}
                            onChange={() => togglePermission(selectedRole.id, perm.id)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Button variant="secondary" type="button">Cancel</Button>
                  <Button variant="primary" onClick={() => alert('Permissions saved!')}>Save Permissions</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
}
