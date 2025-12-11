import path from "path";
import fs from "fs";

const DATA_PATH = path.join(process.cwd(), "server", "data.json");

const defaultData = {
  roles: [
    {
      id: 1,
      name: "SuperAdmin",
      description: "Super Administrator - Full system access",
    },
    {
      id: 2,
      name: "Hospital",
      description: "Hospital Admin - Hospital management access",
    },
    {
      id: 3,
      name: "Doctor",
      description: "Doctor - Limited access to assigned hospital and patients",
    },
  ],
  users: [
    {
      id: 1,
      email: "admin@duralux.com",
      password_hash: "__PLAINTEXT__123456",
      first_name: "Super",
      last_name: "Admin",
      phone: null,
      role_id: 1,
      hospital_id: null,
      status: "active",
      is_blocked: 0,
      block_reason: null,
      blocked_at: null,
      last_login: null,
      login_attempts: 0,
      locked_until: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      deleted_at: null,
    },
  ],
  hospitals: [],
  tokens: [],
  audit_logs: [],
};

export async function initDb() {
  if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(defaultData, null, 2));
  }
}

function readData() {
  try {
    const content = fs.readFileSync(DATA_PATH, "utf8");
    return JSON.parse(content);
  } catch (e) {
    return defaultData;
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

function generatePassword(email) {
  const name = email.split("@")[0];
  return `${name}@${Math.floor(100 + Math.random() * 900)}`;
}

// Parse basic SQL-like queries
export function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    try {
      const data = readData();

      if (sql.includes("INSERT INTO users")) {
        const newUser = {
          id: Math.max(0, ...data.users.map((u) => u.id || 0)) + 1,
          email: params[0],
          password_hash: params[1],
          first_name: params[2] || null,
          last_name: params[3] || null,
          phone: null,
          role_id: params[4] || 3,
          hospital_id: null,
          status: "active",
          is_blocked: 0,
          block_reason: null,
          blocked_at: null,
          last_login: null,
          login_attempts: 0,
          locked_until: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          deleted_at: null,
        };
        data.users.push(newUser);
        writeData(data);
        resolve({ lastID: newUser.id, changes: 1 });
      } else if (sql.includes("INSERT INTO hospitals")) {
        const newHospital = {
          id: Math.max(0, ...data.hospitals.map((h) => h.id || 0)) + 1,
          name: params[0],
          email: params[1],
          phone: params[2] || null,
          address: params[3] || null,
          city: params[4] || null,
          state: params[5] || null,
          
          zipcode: params[6] || null,
          country: params[7] || null,
          license_number: params[8] || null,
          beds_count: params[9] || 0,
          status: "active",
          is_blocked: 0,
          blocked_reason: null,
          blocked_at: null,
          onboarded_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),

          generated_password: null,
        };

        data.hospitals.push(newHospital);

        // -------- Create Hospital Admin User ----------
        const password = generatePassword(newHospital.email); // auto password
        const newUser = {
          id: Math.max(0, ...data.users.map((u) => u.id || 0)) + 1,
          email: newHospital.email,
          password_hash: `__PLAINTEXT__${password}`,
          first_name: newHospital.name,
          last_name: "Admin",
          phone: newHospital.phone,
          role_id: 2, // Hospital admin role
          hospital_id: newHospital.id,
          status: "active",
          is_blocked: 0,
          block_reason: null,
          blocked_at: null,
          last_login: null,
          login_attempts: 0,
          locked_until: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          deleted_at: null,
        };
        newHospital.generated_password = password;

        data.users.push(newUser);

        writeData(data);

        resolve({
          lastID: newHospital.id,
          userPassword: password, // so you can show/send it
          changes: 1,
        });
      } else if (sql.includes("INSERT INTO audit_logs")) {
        const newLog = {
          id: Math.max(0, ...data.audit_logs.map((l) => l.id || 0)) + 1,
          user_id: params[0],
          action: params[1],
          entity_type: params[2],
          entity_id: params[3],
          old_values: params[4] || null,
          new_values: params[5] || null,
          ip_address: params[6] || null,
          user_agent: params[7] || null,
          created_at: new Date().toISOString(),
        };
        data.audit_logs.push(newLog);
        writeData(data);
        resolve({ lastID: newLog.id, changes: 1 });
      } else if (sql.includes("INSERT INTO patients")) {
        const generatedPassword = generatePassword(params[2]); // you can use email or any logic

        const newPatient = {
          id: Math.max(0, ...data.patients.map((p) => p.id || 0)) + 1,
          first_name: params[0] || null,
          last_name: params[1] || null,
          email: params[2] || null,
          phone: params[3] || null,
          age: params[4] || null,
          gender: params[5] || null,
          address: params[6] || null,
          city: params[7] || null,
          state: params[8] || null,
          zipcode: params[9] || null,
          country: params[10] || null,
          hospital_id: params[11] || null,
          password_hash: `__PLAINTEXT__${generatedPassword}`, // auto-generated password
          status: "active",
          is_blocked: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          deleted_at: null,
          generated_password: generatedPassword, 
        };

        data.patients.push(newPatient);
        writeData(data);

        resolve({
          lastID: newPatient.id,
          userPassword: generatedPassword, 
          changes: 1,
        });
      } else if (sql.includes("UPDATE patients")) {
        const patientId = params[params.length - 1];
        const patient = data.patients.find((p) => p.id === patientId);
        if (!patient) {
          resolve({ lastID: 0, changes: 0 });
          return;
        }

        // Extract SET fields dynamically
        const setPart = sql.split("SET")[1].split("WHERE")[0].trim().split(",");
        setPart.forEach((assignment, idx) => {
          const [col] = assignment.trim().split("=");
          const column = col.trim();
          if (column === "updated_at") {
            patient.updated_at = new Date().toISOString();
          } else {
            patient[column] = params[idx];
          }
        });

        writeData(data);
        resolve({ lastID: patientId, changes: 1 });
      } else if (sql.includes("DELETE FROM patients")) {
        const patientId = params[0];
        const index = data.patients.findIndex((p) => p.id === patientId);
        if (index !== -1) {
          data.patients.splice(index, 1);
          writeData(data);
          resolve({ lastID: patientId, changes: 1 });
        } else {
          resolve({ lastID: 0, changes: 0 });
        }
      } else if (sql.includes("UPDATE hospitals")) {
        const data = readData();

        // Last param = ID in WHERE clause
        const hospitalId = params[params.length - 1];
        const hospital = data.hospitals.find((h) => h.id === hospitalId);

        if (!hospital) {
          resolve({ lastID: 0, changes: 0 });
          return;
        }

        // Extract SET fields from SQL
        const setPart = sql.split("SET")[1].split("WHERE")[0].trim().split(",");

        // Each field corresponds to params in order
        setPart.forEach((assignment, idx) => {
          const [col] = assignment.trim().split("=");
          const column = col.trim();

          if (column === "updated_at") {
            hospital.updated_at = new Date().toISOString();
          } else {
            hospital[column] = params[idx]; // map new values dynamically
          }
        });

        writeData(data);
        resolve({ lastID: hospitalId, changes: 1 });
      }
    } catch (e) {
      reject(e);
    }
  });
}

export function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    try {
      const data = readData();

      if (sql.includes("SELECT * FROM users WHERE email")) {
        const user = data.users.find((u) => u.email === params[0]);
        resolve(user || null);
      } else if (sql.includes("SELECT * FROM users WHERE id")) {
        const user = data.users.find((u) => u.id === params[0]);
        resolve(user || null);
      } else if (sql.includes("SELECT id FROM users WHERE email")) {
        const user = data.users.find((u) => u.email === params[0]);
        resolve(user ? { id: user.id } : null);
      } else if (sql.includes("SELECT * FROM hospitals WHERE id")) {
        const hospital = data.hospitals.find((h) => h.id === params[0]);
        resolve(hospital || null);
      } else if (sql.includes("SELECT * FROM hospitals WHERE email")) {
        const hospital = data.hospitals.find((h) => h.email === params[0]);
        resolve(hospital || null);
      } else if (sql.includes("SELECT * FROM patients WHERE id")) {
        const patient = data.patients.find((p) => p.id === params[0]);
        resolve(patient || null);
      } else if (sql.includes("SELECT * FROM patients WHERE email")) {
        const patient = data.patients.find((p) => p.email === params[0]);
        resolve(patient || null);
      } else {
        resolve(null);
      }
    } catch (e) {
      reject(e);
    }
  });
}

export function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    try {
      const data = readData();

      if (sql.includes("SELECT * FROM hospitals")) {
        resolve(data.hospitals || []);
      } else if (sql.includes("SELECT * FROM users")) {
        resolve(data.users || []);
      } else if (sql.includes("SELECT * FROM audit_logs")) {
        resolve(
          (data.audit_logs || []).sort(
            (a, b) => new Date(b.created_at) - new Date(a.created_at)
          )
        );
      }
      if (sql.includes("SELECT * FROM patients")) {
        resolve(data.patients || []);
      } else {
        resolve([]);
      }
    } catch (e) {
      reject(e);
    }
  });
}
