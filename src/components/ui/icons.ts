/** Minimal line icons (24×24, stroke = currentColor). Paths are original. */
export const icons = {
  down: 'M12 4v16m-7-7 7 7 7-7',
  expand: 'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6',
  fit: 'M10 4v6H4m10-6v6h6M4 14h6v6m10-6h-6v6',
  zoom: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 10h6m-3-3v6',
  close: 'M5 5l14 14M19 5 5 19',
  pin: 'M20 10c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  edit: 'M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4',
  code: 'M8.5 7 3.5 12l5 5m7-10 5 5-5 5',
  rocket: 'M14 4c3.5 0 6 2.5 6 6-1.6 3-4.4 5.5-8 7l-5-5c1.5-3.6 4-6.4 7-8Zm-7 11-3 1 1 3 3-1m6-9.5a1.5 1.5 0 1 0 0 .01',
  mail: 'M3.5 6.5h17v11h-17v-11Zm0 0 8.5 6.5 8.5-6.5',
  external: 'M14 4h6v6m0-6-9 9M18 14v5H5V6h5',
  copy: 'M9 9h10v10H9V9Zm-4 6V5h10',
  check: 'M5 12.5 9.5 17 19 7.5',
  download: 'M12 4v11m-5-5 5 5 5-5M5 20h14',
  lock: 'M7.5 11V8a4.5 4.5 0 0 1 9 0v3M5.5 11h13v9.5h-13V11Z',
} as const

export type IconName = keyof typeof icons
