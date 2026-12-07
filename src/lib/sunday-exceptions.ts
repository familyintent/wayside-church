import { getNextSundayDate } from "./service-dates";

export const fellowshipOfJoy = {
  date: "2026-12-13",
  name: "Fellowship of Joy",
  page: "/events/fellowship-of-joy/",
  time: "9:00–11:30 a.m.",
  notice: "Our Christmas gathering starts at 9:00 a.m. There is no separate 10:00 a.m. gathering that day.",
  id: "fellowship-of-joy-20261213",
  ics: "/calendar/fellowship-of-joy-20261213.ics",
  startUtc: "20261213T140000Z",
  endUtc: "20261213T163000Z",
};

export function getUpcomingSundayException(now?: Date) {
  return getNextSundayDate(now).iso === fellowshipOfJoy.date ? fellowshipOfJoy : null;
}
