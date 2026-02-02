import ExcelJS from "exceljs";
import { NextResponse } from "next/server";
import axios  from "axios";

export const dynamic = "force-dynamic";

const EXPORT_FIELDS = [
  "SmjName",
  "DCode",
  "MemId",
  "UsrId",
  "MemName",
  "Mobile",
  "TokenId",
  "EMEINo",
  "VersionNo",
  "PhoneDet",
  "Device"
]

export async function POST(req) {
  try {
    // 1️⃣ Read payload
    const payload = await req.json();

     const res = await axios.post("https://app.communitymsg.com/api/Samaj/MemberList", payload);

    
    // 3️⃣ Create Excel
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Member List Report");

    sheet.columns = EXPORT_FIELDS.map(f => ({ header: f.toUpperCase(), key: f, width: 20 }));

    res.data.data.forEach(item => {
      const row = {};
      EXPORT_FIELDS.forEach(f => (row[f] = item[f] ?? ""));
      sheet.addRow(row);
    });

    sheet.getRow(1).font = { bold: true };

    const buffer = await workbook.xlsx.writeBuffer();

    // 4️⃣ Return Excel as binary
    /*return new NextResponse(buffer, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": "attachment; filename=message-report.xlsx",
      }
    });*/

    const base64 = Buffer.from(buffer).toString("base64");

    // 4️⃣ Return JSON with file + totals
    return NextResponse.json({ excelBase64: base64});
  } catch (err) {
    console.error("EXPORT ERROR:", err); // logs will appear in terminal
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
