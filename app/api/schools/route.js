import { db } from "@/lib/db";
import fs from "fs";
import path from "path";

export async function POST(req) {
    try {
        const data = await req.formData();
        const name = data.get("name");
        const address = data.get("address");
        const city = data.get("city");
        const state = data.get("state");
        const contact = data.get("contact");
        const email_id = data.get("email_id");
        const imageFile = data.get("image"); // File object

        // Save image
        const fileName = `${Date.now()}-${imageFile.name}`;
        const imagePath = path.join(process.cwd(), "public", "schoolImages", fileName);
        const buffer = Buffer.from(await imageFile.arrayBuffer());
        fs.writeFileSync(imagePath, buffer);

        // Insert into DB
        const [result] = await db.query(
            "INSERT INTO schools (name,address,city,state,contact,email_id,image) VALUES (?,?,?,?,?,?,?)",
            [name, address, city, state, contact, email_id, fileName]
        );

        return new Response(JSON.stringify({ success: true, id: result.insertId }), {
            status: 200,
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), { status: 500 });
    }
}

export async function GET(req) {
    try {
        const [[count]] = await db.query("SELECT COUNT(*) AS total FROM schools");
        const total = count.total || 0;

        const res = await db.query("SELECT * FROM schools");
        const schools = res[0] || [];

        return new Response(
            JSON.stringify({ schools, total, totalPages: 1 }),
            { status: 200 }
        );
    } catch (err) {
        return new Response(
            JSON.stringify({ schools: [], total: 0, totalPages: 1, error: err.message }),
            { status: 500 }
        );
    }
}
