/*
 * Student Names: Батырханұлы Бекжан, Байсалбаев Нұртолған, Қырғызбай Зарина
 * Student IDs: [to be completed by the group]
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */
const words = value => value.toLowerCase().match(/[\p{L}\d]+/gu) || [];
const normalize = text => words(text).join(' ');
export function matchRecord(question, records) {
  const input = ' ' + normalize(question) + ' ';
  const candidates = records.map(record => {
    const names = [record.key,record.title,...record.aliases].map(normalize);
    const scores = names.map(name => {
      if (!name) return 0;
      if (input.includes(' ' + name + ' ')) return name.length + 5;
      if (record.kind === 'person' && name.length >= 4 && words(question).some(w => w.startsWith(name))) return name.length;
      return 0;
    });
    return {record, score:Math.max(...scores)};
  });
  return candidates.sort((a,b) => b.score-a.score).find(item => item.score > 0)?.record;
}
