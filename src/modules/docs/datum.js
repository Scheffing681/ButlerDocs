/* ===== Butler Docs: the calendar day is the phone's day (v114) =====
   Dates were written as `x.toISOString().slice(0,10)` in many modules – that is the day in UTC (London winter time).
   In Germany, between midnight and 1 o'clock (2 o'clock in summer), that is still yesterday: Fristen did not mark today,
   new entries got yesterday's date, a time-of-day Date (setDate(1) at 00:30) slipped into the month before.
   bdYmd(d) gives YYYY-MM-DD of the local day of the phone; every module now uses it. */
function bdYmd(d){if(typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d))return d;const x=d instanceof Date?d:new Date(d);if(isNaN(x))return'';const p=n=>String(n).padStart(2,'0');return x.getFullYear()+'-'+p(x.getMonth()+1)+'-'+p(x.getDate())}
