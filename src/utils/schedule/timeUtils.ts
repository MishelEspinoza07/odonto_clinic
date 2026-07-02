export const toMinutes = (time: string): number => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

export const isBefore = (a: string, b: string) =>
  toMinutes(a) < toMinutes(b);

export const isBetween = (time: string, start: string, end: string) =>
  toMinutes(time) >= toMinutes(start) &&
  toMinutes(time) <= toMinutes(end);

export const overlap = (
  start1: string,
  end1: string,
  start2: string,
  end2: string
) => {
  return toMinutes(start1) < toMinutes(end2) &&
         toMinutes(start2) < toMinutes(end1);
};