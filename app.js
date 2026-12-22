// BookDepository: книги, которые я хочу прочитать.
// Список похож на оглавление книги: слева название, справа дата, между ними точки.

const startBooks = [
  // название, дата начала, время, прочитана ли
  ['Евгений Онегин', '2026-09-10', '19:00', true],
  ['Тарас Бульба', '2026-10-15', '18:00', true],
  ['Вишнёвый сад', '2026-11-05', '20:00', true],
  ['Мартин Иден', '2026-12-12', '21:00', false],
  ['Портрет Дориана Грея', '2027-01-06', '19:30', false],
  ['Богатый папа, бедный папа', '2027-01-25', '18:00', false]
];

const lab = new BookLab('bzhenikov.bookdepository', startBooks);

function part(heading, books, open) {
  const box = document.createElement('div');
  const title = document.createElement('h2');
  title.textContent = heading;
  box.append(title);
  for (const book of books) {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'row';
    const name = document.createElement('b');
    name.textContent = bookTitle(book);
    const date = document.createElement('span');
    date.textContent = dateText(book.date, { day: 'numeric', month: 'long' });
    row.append(name, document.createElement('i'), date);   // между ними точки
    row.onclick = () => open(book.id);
    box.append(row);
  }
  return box;
}

/* Книги разделены на две части: что впереди и что уже прочитано */
new BookScreen(lab, (books, open) => {
  const plan = books.filter(book => !book.read);
  const done = books.filter(book => book.read);
  const parts = [];
  if (plan.length) parts.push(part('Предстоит прочитать', plan, open));
  if (done.length) parts.push(part('Прочитаны', done, open));
  document.getElementById('contents').replaceChildren(...parts);
});
