import ExcelJS from "exceljs";
import { NextResponse } from "next/server";
import axios  from "axios";

export const dynamic = "force-dynamic";

const EXPORT_FIELDS = [
  "msg_send_type" , "group_id" , "smjId" , "samaj_name" , "app_name" , "device"  ,"MemId","MemName","Mobile","token","userId","Dcode",
  "success","failure","recieved","opened","failure_reason",
  "sent_date","sent_time","sender_type","sender_name","phone_details"
];


export async function POST(req) {
  try {
    // 1️⃣ Read payload
    const payload = await req.json();

    console.log(payload);
    let res = "";

    if(payload.type == 1){
     res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_success_log", payload);
    }else if(payload.type == 2){
      res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_failure_log", payload);
    }else if(payload.type == 3){
      res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_recieved_log", payload);
    }else if(payload.type == 4){
      res = await axios.post("https://cmmsg.pioerp.com/api/send_push/dashboard_opened_log", payload);
    }

    
    // 3️⃣ Create Excel
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Message Report");

    sheet.columns = EXPORT_FIELDS.map(f => ({ header: f.toUpperCase(), key: f, width: 20 }));

    res.data.data.forEach(item => {
      const row = {};
      EXPORT_FIELDS.forEach(f => (row[f] = item[f] ?? ""));
      sheet.addRow(row);
    });

     const totals = {
  success: res.data.data.reduce((acc, r) => acc + Number(r.success || 0), 0),
  failure: res.data.data.reduce((acc, r) => acc + Number(r.failure || 0), 0),
  recieved: res.data.data.reduce((acc, r) => acc + Number(r.recieved || 0), 0),
  opened: res.data.data.reduce((acc, r) => acc + Number(r.opened || 0), 0)
};


    console.log(totals);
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
    return NextResponse.json({ excelBase64: base64, totals });
  } catch (err) {
    console.error("EXPORT ERROR:", err); // logs will appear in terminal
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
