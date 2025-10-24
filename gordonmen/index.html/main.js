let age = prompt("Введите ваш возраст:");

if (age === null) {
  alert("Вы отменили ввод");
} else {
  age = age.trim();

  if (age === "") {
    alert("Вы ничего не ввели");
  } else {
    age = Number(age);

    if (age < 10) {
      alert("Вы ребенок");
    } else if (age >= 12 && age <= 17) {
      alert("Вы подросток");
    } else {
      alert("Вы взрослый");
    }
  }
}

