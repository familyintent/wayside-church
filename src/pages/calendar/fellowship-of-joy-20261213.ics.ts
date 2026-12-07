import type { APIRoute } from "astro";
import { buildIcsCalendar, getFellowshipOfJoyCalendarEvent } from "../../lib/calendar";

export const GET: APIRoute = () => new Response(buildIcsCalendar(getFellowshipOfJoyCalendarEvent()), {
  headers: { "Content-Type": "text/calendar; charset=utf-8" },
});
