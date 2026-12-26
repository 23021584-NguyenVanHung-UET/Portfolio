/* fill("Còn thiếu {n} chữ số.", { n: 3 }) → "Còn thiếu 3 chữ số." */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
