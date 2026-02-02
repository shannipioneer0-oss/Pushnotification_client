

export function buildCron({
  type,
  hour,
  minute,
  ampm,
  dayOfWeek,
  dayOfMonth,
  interval
}) {

 const h = to24Hour(hour, ampm);

  switch (type) {
    case "daily":
      return `${minute} ${h} * * *`;

    case "weekly":
      return `${minute} ${h} * * ${dayOfWeek}`;

    case "monthly":
      return `${minute} ${h} ${dayOfMonth} * *`;

    case "interval_hour":
      return `0 */${interval} * * *`;   // every N hours at minute 0

    case "interval_minute":
      return `*/${interval} * * * *`;   // every N minutes

    default:
      return "";
  }



  function to24Hour(hour, ampm) {
  if (ampm === "AM") return hour === 12 ? 0 : hour;
  return hour === 12 ? 12 : hour + 12;
  }




  function getCurrentDate() {
  const now = new Date();

  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12; // convert 0 → 12
  hours = String(hours).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
}






}
