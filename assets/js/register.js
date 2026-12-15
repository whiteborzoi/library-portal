function renderRegister(root) {
  root.innerHTML = `
    <h1>Регистрация читателя</h1>
    <form id="reg-form" style="max-width:600px;background:#fff;padding:24px;border-radius:12px;border:1px solid #E5E7EB">
      <label class="input-label">Фамилия</label>
      <input class="input" name="lastName" placeholder="Иванов">
      <label class="input-label">Имя</label>
      <input class="input" name="firstName" placeholder="Иван">
      <label class="input-label">Отчество</label>
      <input class="input" name="middleName" placeholder="Иванов">
      <label class="input-label">Дата рождения</label>
      <input class="input" name="dob" type="date">
      <h2>Документ</h2>
      <label class="input-label">Тип документа</label>
      <select class="input" name="docType">
        <option>Паспорт РФ</option><option>Загранпаспорт</option><option>Свидетельство о рождении</option>
      </select>
      <label class="input-label">Серия документа</label>
      <input class="input" name="docSeries">
      <label class="input-label">Номер документа</label>
      <input class="input" name="docNumber">
      <label class="input-label">Адрес проживания</label>
      <input class="input" name="address">
      <h2>Данные для регистрации</h2>
      <label class="input-label">Почта</label>
      <input class="input" name="email" type="email" placeholder="example@mail.ru">
      <label class="input-label">Номер телефона</label>
      <input class="input" name="phone" placeholder="+7-912-345-67-89">
      <button class="btn btn-primary" type="submit">Зарегистрироваться</button>
    </form>`;
}