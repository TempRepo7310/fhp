import { NextResponse } from "next/server";
import { initDb, get, run } from "@/server/db";

export async function GET(request, { params }) {
  try {
    await initDb();
    const patient = await get("SELECT * FROM patients WHERE id = ?", [
      parseInt(params.id),
    ]);

    if (!patient) {
      return NextResponse.json({ error: "Patient not found" }, { status: 404 });
    }

    return NextResponse.json({ patient });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    await initDb();
    const body = await request.json();
    const patientId = parseInt(params.id);

    // Only allow certain fields to be updated
    const allowedFields = [
      "first_name",
      "last_name",
      "email",
      "phone",
      "age",
      "gender",
      "address",
      "city",
      "state",
      "zipcode",
      "country",
      "hospital_id",
      "status",
      "is_blocked"
    ];

    const updates = [];
    const params_arr = [];

    allowedFields.forEach((field) => {
      if (body[field] !== undefined) {
        updates.push(`${field} = ?`);
        params_arr.push(body[field]);
      }
    });

    if (updates.length === 0) {
      return NextResponse.json({ error: "No valid fields to update" }, { status: 400 });
    }

    // Always update `updated_at`
    updates.push("updated_at = ?");
    params_arr.push(new Date().toISOString());

    // WHERE clause
    params_arr.push(patientId);

    await run(`UPDATE patients SET ${updates.join(", ")} WHERE id = ?`, params_arr);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await initDb();
    const patientId = parseInt(params.id);

    // Soft delete: mark deleted_at
    await run(
      "UPDATE patients SET deleted_at = ?, updated_at = ? WHERE id = ?",
      [new Date().toISOString(), new Date().toISOString(), patientId]
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
