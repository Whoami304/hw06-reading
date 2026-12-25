// reading.js - a week of reading
let sum = 0;
let bigDays = 0;
let readDays = 0;

for (let day = 1; day <= 7; day++) {
  if (day === 4) {
    continue; // მე-4 დღე დასვენების დღეა, ვტოვებთ
  }

  const pages = 10 + day;
  sum += pages;
  readDays++;

  if (pages > 13) {
    bigDays++;
  }
}

const average = sum / readDays;

// 200-გვერდიანი წიგნის წაკითხვა (დღეში 15 გვერდი)
let totalRead = 0;
let bookDays = 0;

while (totalRead < 200) {
  totalRead += 15;
  bookDays++;
  break 
}

console.log(`სულ წაკითხული გვერდები: ${sum}`);
console.log(`13-ზე მეტგვერდიანი დღეები: ${bigDays}`);
console.log(`საშუალო გვერდების რაოდენობა: ${average.toFixed(2)}`);
console.log(`200-გვერდიანი წიგნის წასაკითხად საჭირო დღეები: ${bookDays}`);
