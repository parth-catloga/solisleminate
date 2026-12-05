import ms, { StringValue } from 'ms';

export const durationToSeconds = (value: string) => {
  const parsed = ms(value as StringValue);
  if (typeof parsed !== 'number' || Number.isNaN(parsed)) {
    throw new Error(`Invalid duration string: ${value}`);
  }
  return Math.max(1, Math.floor(parsed / 1000));
};
