const DAY_MS = 24 * 60 * 60 * 1000;
const daysFromNow = (days) =>
  new Date(Date.now() + days * DAY_MS).toISOString();
const coverByIsbn = (isbn) =>
  `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;

export const FINE_PER_DAY = 10;

const BOOK_ROWS = [
  [
    "Хоббит",
    "Дж. Р. Р. Толкин",
    1,
    3,
    "9780547928227",
    "Бильбо Бэггинс живёт тихой жизнью, пока гном-изгнанник и волшебник Гэндальф не втягивают его в поход за сокровищами дракона.",
  ],
  [
    "Властелин колец: Братство Кольца",
    "Дж. Р. Р. Толкин",
    1,
    2,
    "9780547928210",
    "Фродо получает Кольцо Всевластья и отправляется в путь вместе с Братством, чтобы уничтожить его в огне Роковой горы.",
  ],
  [
    "Игра престолов",
    "Джордж Р. Р. Мартин",
    1,
    3,
    "9780553593716",
    "Знатные дома Вестероса борются за Железный трон, а на севере просыпается древняя угроза.",
  ],
  [
    "Имя ветра",
    "Патрик Ротфусс",
    1,
    2,
    "9780756404741",
    "Трактирщик Квоут рассказывает историю своей жизни: от бродячей труппы до университета магии.",
  ],
  [
    "Рождённый туманом",
    "Брэндон Сандерсон",
    1,
    2,
    "9780765311788",
    "Воровка Вин попадает в команду, которая готовит восстание против бессмертного Властелина.",
  ],
  [
    "Ведьмак: Последнее желание",
    "Анджей Сапковский",
    2,
    3,
    "9780316029186",
    "Сборник историй о Геральте из Ривии, охотнике на чудовищ, и его непростых встречах с людьми и нежитью.",
  ],
  [
    "Гидеон Девятая",
    "Тэмси Мьюир",
    2,
    2,
    "9781250313195",
    "Мечница Гидеон и некромантка Харрохак отправляются в мрачный замок, где решается судьба бессмертия.",
  ],
  [
    "Дракула",
    "Брэм Стокер",
    3,
    3,
    "9780141439846",
    "Классика готического романа: юрист Джонатан Харкер попадает в замок графа и обнаруживает его страшную тайну.",
  ],
  [
    "Франкенштейн",
    "Мэри Шелли",
    3,
    2,
    "9780141439471",
    "Молодой учёный создаёт живое существо, но не готов взять на себя ответственность за свой эксперимент.",
  ],
  [
    "Гарри Поттер и философский камень",
    "Дж. К. Роулинг",
    4,
    4,
    "9780590353427",
    "Мальчик узнаёт, что он волшебник, и отправляется учиться в школу чародейства Хогвартс.",
  ],
  [
    "Эрагон",
    "Кристофер Паолини",
    4,
    2,
    "9780375826689",
    "Деревенский парень находит драконье яйцо и становится Всадником, на которого надеется вся страна.",
  ],
  [
    "Шестёрка воронов",
    "Ли Бардуго",
    4,
    2,
    "9781627792127",
    "Банда отчаянных воров собирается на самое дерзкое ограбление в истории города Кеттердама.",
  ],
];

export const db = {
  nextId: 100,
  categories: [
    { id: 1, name: "Эпическое фэнтези" },
    { id: 2, name: "Тёмное фэнтези" },
    { id: 3, name: "Готика" },
    { id: 4, name: "Для подростков" },
  ],
  users: [
    {
      id: 1,
      fullName: "Администратор",
      email: "admin@library.kg",
      password: "admin123",
      role: "ADMIN",
    },
    {
      id: 2,
      fullName: "Айбек Тоилбеков",
      email: "student@library.kg",
      password: "student123",
      role: "STUDENT",
      group: "ИС-21",
      blocked: false,
    },
    {
      id: 3,
      fullName: "Айгерим Сыдыкова",
      email: "aigerim@library.kg",
      password: "student123",
      role: "STUDENT",
      group: "ИС-22",
      blocked: false,
    },
    {
      id: 4,
      fullName: "Заблокированный Студент",
      email: "blocked@library.kg",
      password: "blocked123",
      role: "STUDENT",
      group: "ИС-21",
      blocked: true,
    },
  ],
  books: BOOK_ROWS.map(
    ([title, author, categoryId, copies, isbn, description], index) => ({
      id: index + 1,
      title,
      author,
      categoryId,
      copies,
      description,
      coverUrl: coverByIsbn(isbn),
      qrCode: `BOOK-${String(index + 1).padStart(4, "0")}`,
      createdAt: daysFromNow(-index * 3),
    }),
  ),
  loans: [
    {
      id: 1,
      bookId: 1,
      studentId: 2,
      issuedAt: daysFromNow(-20),
      dueDate: daysFromNow(-5),
      returnedAt: null,
      finePaid: false,
    },
    {
      id: 2,
      bookId: 4,
      studentId: 2,
      issuedAt: daysFromNow(-5),
      dueDate: daysFromNow(2),
      returnedAt: null,
      finePaid: false,
    },
    {
      id: 3,
      bookId: 8,
      studentId: 2,
      issuedAt: daysFromNow(-3),
      dueDate: daysFromNow(11),
      returnedAt: null,
      finePaid: false,
    },
    {
      id: 4,
      bookId: 5,
      studentId: 2,
      issuedAt: daysFromNow(-40),
      dueDate: daysFromNow(-26),
      returnedAt: daysFromNow(-27),
      finePaid: true,
    },
    {
      id: 5,
      bookId: 2,
      studentId: 3,
      issuedAt: daysFromNow(-12),
      dueDate: daysFromNow(-2),
      returnedAt: null,
      finePaid: false,
    },
    {
      id: 6,
      bookId: 7,
      studentId: 3,
      issuedAt: daysFromNow(-2),
      dueDate: daysFromNow(12),
      returnedAt: null,
      finePaid: false,
    },
  ],
};

export const newId = () => {
  db.nextId += 1;
  return db.nextId;
};
