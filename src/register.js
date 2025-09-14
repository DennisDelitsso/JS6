document.getElementById('projectForm').addEventListener('submit', (event) => {
  event.preventDefault(); // Отключаем стандартную отправку формы

  // Сбор данных из формы
  const data = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    age: parseInt(document.getElementById('age').value, 10),
    project: document.getElementById('project').value.trim()
  };

  // Можно отправить данные на сервер или сохранить в localStorage
  console.log('Собранные данные:', data);
  localStorage.setItem('formData', JSON.stringify(data));

  // Создание текста для файла
  const textContent =
    `Имя: ${data.firstName}\n` +
    `Фамилия: ${data.lastName}\n` +
    `Возраст: ${data.age}\n` +
    `Проект: ${data.project}\n`;

  // Генерация txt-файла
  const blob = new Blob([textContent], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'registration_data.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Показываем сообщение об успешной регистрации
  alert('Вы успешно прошли регистрацию, до встречи!');

  // При желании — сбрасываем форму
  document.getElementById('projectForm').reset();
});