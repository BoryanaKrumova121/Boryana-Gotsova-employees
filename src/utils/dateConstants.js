const EN_MONTHS = {
  january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
  july: 6, august: 7, september: 8, october: 9, november: 10, december: 11,
  jan: 0, feb: 1, mar: 2, apr: 3, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
};

const EXCEL_BASE_UTC = Date.UTC(1899, 11, 30);
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const toExcelSerial = (year, month, day) =>
  Math.floor((Date.UTC(year, month - 1, day) - EXCEL_BASE_UTC) / MS_PER_DAY);

const EXCEL_SERIAL_MIN = toExcelSerial(1954, 1, 1);
const EXCEL_SERIAL_MAX = toExcelSerial(2064, 12, 31);
const ZERO_BASED_MONTH_OFFSET = 1;

const ISO_GROUP = { YEAR: 1, MONTH: 2, DAY: 3 };
const DMY_GROUP = { DAY: 1, MONTH: 2, YEAR: 3 };
const TEXT_GROUP = { DAY: 1, MONTH_NAME: 2, YEAR: 3 };

const WEEKDAY_PREFIX_RE = /^[A-Za-z]+,\s*/;
const ISO_DATE_RE = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;
const DMY_RE = /^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})$/;
const TEXTUAL_RE = /^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})\.?$/;

export const DATE_CONSTANTS = {
  EN_MONTHS,
  EXCEL_BASE_UTC,
  MS_PER_DAY,
  EXCEL_SERIAL_MIN,
  EXCEL_SERIAL_MAX,
  ZERO_BASED_MONTH_OFFSET,
  ISO_GROUP,
  DMY_GROUP,
  TEXT_GROUP,
  WEEKDAY_PREFIX_RE,
  ISO_DATE_RE,
  DMY_RE,
  TEXTUAL_RE,
};
