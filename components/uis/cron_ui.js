
"use client";

import { useEffect, useState } from "react";
import { buildCron } from "../utils/utils";
import { time } from "framer-motion";


const DAYS = [
  "Sunday", "Monday", "Tuesday",
  "Wednesday", "Thursday", "Friday", "Saturday"
];

export default function CronScheduler({ handledatetime}) {
  const [form, setForm] = useState({
    type: "daily",
    hour: 9,
    minute: 0,
    ampm: "AM",
    dayOfWeek: 1,
    dayOfMonth: 1,
    interval: 1
  });


 
  const [date, setDate] = useState("");
  const [time_specific, setTime] = useState("");

  const handleDateChange = (e) => {
    const value = e.target.value; // YYYY-MM-DD
    if (!value) return;

    const [year, month, day] = value.split("-");
    setDate(`${day}/${month}/${year}`); // DD/MM/YYYY
  };

  const handleTimeChange = (e) => {
    const value = e.target.value; // HH:mm
    if (!value) return;

    setTime(`${value}:00`); // HH:mm:ss
  };


   useEffect(() => {

  if (form.type === "specific_time") {
    handledatetime(`0,${date}-${time_specific}`);
  } else {
    handledatetime(cron+","+"0");
  }

}, [form.type , form.hour ,form.minute ,form.ampm ,form.dayOfWeek ,form.dayOfMonth ,form.interval ,date , time_specific]);



  const update = (data) =>
    setForm((prev) => ({ ...prev, ...data }));

  const cron = buildCron(form);

  const summaryText = () => {
    const time = `${form.hour}:${String(form.minute).padStart(2, "0")} ${form.ampm}`;
    if (form.type === "daily") return `Every day at ${time}`;
    if (form.type === "weekly") return `Every ${DAYS[form.dayOfWeek]} at ${time}`;
    if (form.type === "monthly") return `Every month on day ${form.dayOfMonth} at ${time}`;
    if (form.type === "interval_hour") return `Every ${form.interval} hour(s)`;
    if (form.type === "interval_minute") return `Every ${form.interval} minute(s)`;
    if (form.type === "specific_time") return `On Date Time ${date} ${time_specific}`;
  };

  return (
    <div className="max-w-lg mt-10">
      <div className="shadow-xl rounded-2xl p-6 space-y-6">

        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            Scheduler
          </h2>
          <p className="text-sm text-gray-500">
            Configure when your background task should run
          </p>
        </div>

        {/* Schedule Type */}
        <div>
          <label className="block text-md font-medium text-gray-700 mb-1">
            Schedule Type
          </label>
          <select
            className="w-full rounded-lg border-gray-300 ring-2 ring-blue-500 p-2 text-black"
            value={form.type}
            onChange={(e) => update({ type: e.target.value })}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="interval_hour">Interval (Hours)</option>
            <option value="interval_minute">Interval (Minutes)</option>
            <option value="specific_time">Specific Date Time</option>
          </select>
        </div>

        {/* Time */}
        {["daily", "weekly", "monthly"].includes(form.type) && (
          <div>
            <label className="block text-md font-medium text-gray-700 mb-2">
              Time
            </label>

            <div className="grid grid-cols-3 gap-3">
              <input
                type="number"
                min={1}
                max={12}
                className="rounded-lg border-gray-300 p-2 ring-2 ring-black-500 text-center text-black"
                value={form.hour}
                onChange={(e) => update({ hour: Number(e.target.value) })}
              />

              <input
                type="number"
                min={0}
                max={59}
                className="rounded-lg border-gray-300 p-2 ring-2 ring-black-500 text-center text-black"
                value={form.minute}
                onChange={(e) => update({ minute: Number(e.target.value) })}
              />

              <select
                className="rounded-lg border-gray-300 p-2 ring-2 ring-black-500 text-black"
                value={form.ampm}
                onChange={(e) => update({ ampm: e.target.value })}
                >
                <option>AM</option>
                <option>PM</option>
              </select>
            </div>
          </div>
        )}

        {/* Weekly */}
        {form.type === "weekly" && (
          <div>
            <label className="block text-md font-medium text-gray-700 mb-1">
              Day of Week
            </label>
            <select
              className="w-full rounded-lg border-gray-300 p-2 ring-2 ring-black-500 text-black"
              value={form.dayOfWeek}
              onChange={(e) => update({ dayOfWeek: Number(e.target.value) })}
            >
              {DAYS.map((d, i) => (
                <option key={i} value={i}>{d}</option>
              ))}
            </select>
          </div>
        )}

        {/* Monthly */}
        {form.type === "monthly" && (
          <div>
            <label className="block text-md font-medium mb-1 text-black">
              Day of Month
            </label>
            <input
              type="number"
              min={1}
              max={31}
              className="w-full rounded-lg border-gray-300 p-2 ring-2 ring-black-500 text-black"
              value={form.dayOfMonth}
              onChange={(e) => update({ dayOfMonth: Number(e.target.value) })}
            />
          </div>
        )}

        {/* Interval */}
        {form.type.includes("interval") && (
          <div>
            <label className="block text-md font-medium mb-1 text-black">
              Interval
            </label>
            <input
              type="number"
              min={1}
              max={60}
              className="w-full rounded-lg p-2 ring-2 ring-black-500 text-black"
              value={form.interval}
              onChange={(e) => update({ interval: Number(e.target.value) })}
            />
          </div>
        )}

         {form.type.includes("specific_time") && (


          <div>
        
      <input type="date" onChange={handleDateChange} className="rounded-lg border-gray-300 p-2 ring-2 ring-black-500 text-center text-black"/>
      <input type="time" onChange={handleTimeChange} className="rounded-lg mx-5 border-gray-300 p-2 ring-2 ring-black-500 text-center text-black"/>


          </div>


         )}

        {/* Result */}
        <div className="bg-gray-50 border rounded-xl p-4 space-y-1">
          <p className="text-xs text-gray-500 uppercase">Cron Expression</p>
          <code className="text-blue-600 font-mono text-sm">{cron}</code>
          <p className="text-green-700 text-sm">{summaryText()}</p>
        </div>

      </div>
    </div>
  );
}