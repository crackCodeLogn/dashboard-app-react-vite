import currency from "currency.js";

export class Utils {
  static yValueFormat(value: number): string {
    return value.toFixed(2);
  }

  static yValueFormatAsNumber(value: number): number {
    return Number(this.yValueFormat(value));
  }

  /* input in yyyyMMdd number format, output in 'yyyy-MM-dd' string format */
  static getDateInString(date: number): string {
    const dateStr = date.toString();
    const year = dateStr.substring(0, 4);
    const month = dateStr.substring(4, 6);
    const day = dateStr.substring(6, 8);
    return `${year}-${month}-${day}`;
  }

  static formatDollar(value: number | undefined): string {
    if (!value) value = 0.0;
    return currency(value).format();
  }

  static formatInr(value: number | undefined): string {
    if (!value) value = 0.0;
    return currency(value, {
      symbol: '₹',
      useVedic: true
    }).format();
  }

  static getPercentage(mapValue: number | undefined, total: number | undefined): string {
    if (mapValue === undefined || total === undefined) return '0.00%';
    return `${Utils.yValueFormat(100 * (mapValue / total))}%`;
  }

  static getPercentageWithoutSign(mapValue: number | undefined, total: number | undefined): number {
    const percentage = this.getPercentage(mapValue, total);
    return Number(percentage.substring(0, percentage.length - 1));
  }
}