import { DATE_CONSTANTS } from "./dateConstants";
const {
  EN_MONTHS,
  EXCEL_BASE_UTC,
  MS_PER_DAY,
  EXCEL_SERIAL_MIN,
  EXCEL_SERIAL_MAX,
  WEEKDAY_PREFIX_RE,
  ISO_DATE_RE,
  DMY_RE,
  TEXTUAL_RE,
  ZERO_BASED_MONTH_OFFSET,
  ISO_GROUP,
  DMY_GROUP,
  TEXT_GROUP,
} = DATE_CONSTANTS;

const parseExcelSerial = (input) => {
  const asNum = Number(String(input).replace(',', '.'));
  if (!Number.isFinite(asNum)) return null;
  if (asNum < EXCEL_SERIAL_MIN || asNum > EXCEL_SERIAL_MAX) return null;
  const ms = asNum * MS_PER_DAY;
  return new Date(EXCEL_BASE_UTC + ms);
};

const normalizeYear = (yearStr) => {
  const yearNumber = Number(yearStr);
  if (!Number.isFinite(yearNumber)) return NaN;
  return yearStr && yearStr.length === 2 ? 2000 + yearNumber : yearNumber;
};

const monthIndexFromNumber = (mStr) => Number(mStr) - ZERO_BASED_MONTH_OFFSET;
const monthIndexFromName = (name) => EN_MONTHS[name.toLowerCase()];

const tryParseWith = (regex, input, map) => {
  const match = regex.exec(input);
  if (!match) return null;
  const day = Number(match[map.day]);
  const year = normalizeYear(match[map.year]);
  const monthIndex = map.monthName
    ? monthIndexFromName(match[map.monthName])
    : monthIndexFromNumber(match[map.month]);
  if (!Number.isFinite(day) || !Number.isFinite(year) || monthIndex == null) return null;
  return new Date(year, monthIndex, day);
};

const parseISO = (input) =>
  tryParseWith(ISO_DATE_RE, input, { year: ISO_GROUP.YEAR, month: ISO_GROUP.MONTH, day: ISO_GROUP.DAY });

const parseDMY = (input) =>
  tryParseWith(DMY_RE, input, { day: DMY_GROUP.DAY, month: DMY_GROUP.MONTH, year: DMY_GROUP.YEAR });

const parseTextual = (input) =>
  tryParseWith(TEXTUAL_RE, input, { day: TEXT_GROUP.DAY, monthName: TEXT_GROUP.MONTH_NAME, year: TEXT_GROUP.YEAR });

const parseLoose = (input) => {
  const parsedDate = new Date(input);
  return isNaN(parsedDate.getTime()) ? null : parsedDate;
};

const parseExcelDate = (dateString) => {
  if (!dateString) return new Date();
  let clean = String(dateString).trim();
  if (!clean) return new Date();

  clean = clean.replace(WEEKDAY_PREFIX_RE, '').trim();

  return (
    parseExcelSerial(clean) ||
    parseISO(clean) ||
    parseDMY(clean) ||
    parseTextual(clean) ||
    parseLoose(clean) ||
    new Date()
  );
};

export { parseExcelDate };
