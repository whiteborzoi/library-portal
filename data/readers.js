window.READERS = [
  { id:1, lastName:"Иванов", firstName:"Иван", middleName:"Иванович",
    dob:"2004-02-01", docType:"Паспорт РФ", docSeries:"4501", docNumber:"123456",
    address:"г. Москва, ул. Юности, д. 9", email:"ivanov@mail.ru",
    phone:"+7-912-345-67-89" },
  { id:2, lastName:"Петров", firstName:"Пётр", middleName:"Петрович",
    dob:"1999-05-10", docType:"Паспорт РФ", docSeries:"4502", docNumber:"654321",
    address:"г. Москва, ул. Ленина, д. 1", email:"petrov@mail.ru",
    phone:"+7-912-111-22-33" }
];

// Сохранение нового читателя в localStorage (имитация записи в БД)
function saveReader(reader) {
  const list = JSON.parse(localStorage.getItem('readers') || '[]');
  reader.id = Date.now();
  list.push(reader);
  localStorage.setItem('readers', JSON.stringify(list));
  return reader;
}

function getReaders() {
  const fromStorage = JSON.parse(localStorage.getItem('readers') || '[]');
  return [...READERS, ...fromStorage];
}