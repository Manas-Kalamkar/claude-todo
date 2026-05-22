export const CATS = {
  work:     { color: '#534AB7', bg: '#EEEDFE', text: '#3C3489', bgDark: '#26215C', textDark: '#CECBF6' },
  personal: { color: '#0F6E56', bg: '#E1F5EE', text: '#085041', bgDark: '#04342C', textDark: '#9FE1CB' },
  health:   { color: '#D85A30', bg: '#FAECE7', text: '#712B13', bgDark: '#4A1B0C', textDark: '#F5C4B3' },
  learning: { color: '#185FA5', bg: '#E6F1FB', text: '#0C447C', bgDark: '#042C53', textDark: '#B5D4F4' },
  other:    { color: '#5F5E5A', bg: '#F1EFE8', text: '#444441', bgDark: '#2C2C2A', textDark: '#D3D1C7' },
};

export const FILTER_DEFS = [
  { key: 'all', label: 'all' },
  { key: 'active', label: 'active' },
  { key: 'done', label: 'done' },
  ...Object.keys(CATS).map(k => ({ key: k, label: k })),
];

export const SAMPLE_TODOS = [
  { text: 'がんばて', cat: 'work', done: false }
];
