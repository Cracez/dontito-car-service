const SANTIAGO_TIMEZONE = 'America/Santiago';

const WEEKDAY_TO_INDEX = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const santiagoFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: SANTIAGO_TIMEZONE,
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const MORNING_OPEN = 9 * 60; // 09:00
const BREAK_START = 14 * 60; // 14:00
const BREAK_END = 15 * 60; // 15:00
const WEDNESDAY_CLOSE = 17 * 60; // 17:00
const REGULAR_CLOSE = 18 * 60 + 30; // 18:30

/**
 * Evalua el estado operativo del taller segun la hora oficial de Chile (America/Santiago).
 *
 * @param {Date} [date=new Date()] Fecha de referencia a evaluar.
 * @returns {{
 *   status: 'open' | 'break' | 'closed',
 *   label: string,
 *   detail: string,
 *   dayIndex: number,
 *   currentTime: string,
 * }}
 */
export function getWorkshopScheduleStatus(date = new Date()) {
  const parts = santiagoFormatter.formatToParts(date);
  const partMap = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  const dayIndex = WEEKDAY_TO_INDEX[partMap.weekday] ?? 0;
  const rawHour = Number.parseInt(partMap.hour, 10);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number.parseInt(partMap.minute, 10);
  const totalMinutes = hour * 60 + minute;
  const currentTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

  if (dayIndex === 0) {
    return {
      status: 'closed',
      label: 'Cerrado',
      detail: 'Domingo cerrado. Retomamos atención el lunes a las 09:00.',
      dayIndex,
      currentTime,
    };
  }

  if (dayIndex === 6) {
    if (totalMinutes < MORNING_OPEN) {
      return {
        status: 'closed',
        label: 'Cerrado',
        detail: 'Hoy sábado atendemos en jornada continua de 09:00 a 14:00.',
        dayIndex,
        currentTime,
      };
    }

    if (totalMinutes < BREAK_START) {
      return {
        status: 'open',
        label: 'Abierto',
        detail: 'Jornada continua de sábado hasta las 14:00.',
        dayIndex,
        currentTime,
      };
    }

    return {
      status: 'closed',
      label: 'Cerrado',
      detail: 'Domingo cerrado. Volvemos el lunes a las 09:00.',
      dayIndex,
      currentTime,
    };
  }

  const isWednesday = dayIndex === 3;
  const afternoonClose = isWednesday ? WEDNESDAY_CLOSE : REGULAR_CLOSE;

  if (totalMinutes < MORNING_OPEN) {
    return {
      status: 'closed',
      label: 'Cerrado',
      detail: isWednesday
        ? 'Hoy miércoles atendemos 09:00–14:00 y 15:00–17:00.'
        : 'Hoy atendemos 09:00–14:00 y 15:00–18:30.',
      dayIndex,
      currentTime,
    };
  }

  if (totalMinutes < BREAK_START) {
    return {
      status: 'open',
      label: 'Abierto',
      detail: isWednesday
        ? 'Colación de 14:00 a 15:00. En la tarde atendemos hasta las 17:00.'
        : 'Colación de 14:00 a 15:00. En la tarde atendemos hasta las 18:30.',
      dayIndex,
      currentTime,
    };
  }

  if (totalMinutes < BREAK_END) {
    return {
      status: 'break',
      label: 'Colación',
      detail: isWednesday
        ? 'Pausa de colación (14:00–15:00). Reabrimos de 15:00 a 17:00.'
        : 'Pausa de colación (14:00–15:00). Reabrimos de 15:00 a 18:30.',
      dayIndex,
      currentTime,
    };
  }

  if (totalMinutes < afternoonClose) {
    return {
      status: 'open',
      label: 'Abierto',
      detail: isWednesday
        ? 'Horario de miércoles: atención de tarde hasta las 17:00.'
        : 'Atención de tarde hasta las 18:30.',
      dayIndex,
      currentTime,
    };
  }

  return {
    status: 'closed',
    label: 'Cerrado',
    detail:
      dayIndex === 5
        ? 'Mañana sábado atendemos de 09:00 a 14:00. Puedes dejar tu consulta por WhatsApp.'
        : 'Volvemos mañana a las 09:00. Puedes dejar tu consulta por WhatsApp.',
    dayIndex,
    currentTime,
  };
}
