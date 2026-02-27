# Задание к занятию "Типы данных"

## Задача 1 "Одежда по погоде"

### Цель задания
Закрепить на практике работу с типом данных *boolean* и не только.

### Описание задачи
Вы хотите реализовать параметризированную функцию `showTheWeather`, которая в зависимости от погодных условий будет давать рекомендации по выходу на улицу и способу добраться до работы.
Параметры означаются следующие данные:
- `temperature` - температура, действительное целое число;
- `stormWarning` - штормовое предупреждение тип данных - boolean (true);
- `snow`  - снег - boolean (true);
- `blackIce` - гололедица - boolean (true);
- `rain` - дождь - boolean (true);
- `presInOffice` - обязательно быть в офисе - boolean (true).

### Что нужно сделать
Реализуем следующий рекомендательный алгоритм:
  - Если температура ниже -30, или температура выше +30, или штормовое предупреждение и не обязательно быть в офисе, то рекомендация ***Оставайтесь дома***
  - Если температура ниже -10, то рекомендация ***Наденьте зимнюю верхнюю одежду***
  - Если температура от -10 до +15, то рекомендуем ***Наденьте демисезонную верхнюю одежду***
  - Если температура выше +15, то рекомендуем ***Наденьте летнюю верхнюю одежду***
  - Если на улице снег или гололед и мы не остаемся дома, то дополните рекомендацию фразой ***Добирайтесь общественным транспортом***
  - Если на улице дождь и мы не остаемся дома, то дополните рекомендацию фразой ***Возьмите зонтик***
  - Рекомендации выводим в консоль браузера

Договорённости:
- диапазона температур и видов одежды по 3:
  - `< -10` (хоть до минус бесконечность) - зимняя верхняя одежда;
  - `< +15 >= -10` - демисезонная верхняя одежда;
  - `>= +15` - верхняя летняя одежда (хоть до плюс бесконечности).
- при условии не обязательно быть в офисе - вообще никуда не ходим. Типа же только рекомендации ходить/не ходить в офис, а не вообще по улице гулять

Так называемой защиты от дурака - нет. Т.е. не чётко проверяем при какой температуре может быть дождь/снег/гололёд. Всё из-за тех же не точных диапазонов температур. Средний диапазон слишком большой - `< +15 >= -10`. При "больших" минусах то конечно дождя быть не может, но вот с гололёдом в диапазон попасть сложнее, отнесём его как раз к этому среднему, следовательно дождь сюда уже не впихнёшь. Дождь оставим выше +15.

##### Примеры результатов
 
Ввод: 
* showTheWeather(-40, true, false, false, false, false) // Оставайтесь дома
* showTheWeather(-40, false, false, false, false, false) // Оставайтесь дома
* showTheWeather(-20, true, false, false, false, false) // Оставайтесь дома
* showTheWeather(-20, false, false, false, false, false) // Оставайтесь дома
* showTheWeather(5, true, false, false, false, false) // Оставайтесь дома
* showTheWeather(5, false, false, false, false, false) // Оставайтесь дома
* showTheWeather(20, true, false, false, false, false) // Оставайтесь дома
* showTheWeather(20, true, false, true, false, false) // Оставайтесь дома
* showTheWeather(20, false, false, false, false, false) // Оставайтесь дома
* showTheWeather(20, false, false, true, false, false) // Оставайтесь дома
* showTheWeather(40, true, false, false, false, false) // Оставайтесь дома
* showTheWeather(40, true, false, true, false, false) // Оставайтесь дома
* showTheWeather(40, false, false, true, false, false) // Оставайтесь дома
* showTheWeather(-40, true, true, false, false, false) // Зимнюю верхнюю одежду
* showTheWeather(-40, true, true, false, false, true) // Зимнюю верхнюю одежду. Добирайтесь общественным транспортом
* showTheWeather(-40, true, true, false, true, false) // Зимнюю верхнюю одежду. Добирайтесь общественным транспортом
* showTheWeather(-40, false, true, false, false, false) // Зимнюю верхнюю одежду
* showTheWeather(-40, false, true, false, false, true) // Зимнюю верхнюю одежду. Добирайтесь общественным транспортом
* showTheWeather(-40, false, true, false, true, false) // Зимнюю верхнюю одежду. Добирайтесь общественным транспортом
* showTheWeather(-20, true, true, false, false, false) // Зимнюю верхнюю одежду
* showTheWeather(-20, false, true, false, false, false) // Зимнюю верхнюю одежду
* showTheWeather(5, true, true, false, false, false) // Демисезонную верхнюю одежду
* showTheWeather(5, true, true, false, false, true) // Демисезонную верхнюю одежду. Добирайтесь общественным транспортом
* showTheWeather(5, true, true, false, true, false) // Демисезонную верхнюю одежду. Добирайтесь общественным транспортом
* showTheWeather(5, true, true, false, true, true) // Демисезонную верхнюю одежду. Добирайтесь общественным транспортом
* showTheWeather(5, false, true, false, false, false) // Демисезонную верхнюю одежду
* showTheWeather(5, false, true, false, true, false) // Демисезонную верхнюю одежду. Добирайтесь общественным транспортом
* showTheWeather(5, false, true, false, false, true) // Демисезонную верхнюю одежду. Добирайтесь общественным транспортом
* showTheWeather(5, false, true, false, true, true) // Демисезонную верхнюю одежду. Добирайтесь общественным транспортом
* showTheWeather(20, true, true, false, false, false) // Летнюю верхнюю одежду
* showTheWeather(20, true, true, true, false, false) // Летнюю верхнюю одежду. Возьмите зонтик
* showTheWeather(20, false, true, false, false, false) // Летнюю верхнюю одежду
* showTheWeather(20, false, true, true, false, false) // Летнюю верхнюю одежду. Возьмите зонтик
* showTheWeather(40, true, true, false, false, false) // Летнюю верхнюю одежду
* showTheWeather(40, true, true, true, false, false) // Летнюю верхнюю одежду. Возьмите зонтик
* showTheWeather(40, false, true, false, false, false) // Летнюю верхнюю одежду
* showTheWeather(40, false, true, true, false, false) // Летнюю верхнюю одежду. Возьмите зонтик
 
## Результат при правильном решении задания
![графическое представление](Jasmine/results/1.png)

## Требования по выполнению домашней работы

1. Все тесты успешно выполняются.
2. Соблюдается [кодстайл](https://github.com/netology-code/codestyle/tree/master/js#%D0%BF%D1%80%D0%B0%D0%B2%D0%B8%D0%BB%D0%B0-%D0%BE%D1%84%D0%BE%D1%80%D0%BC%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F-javascript-%D0%BA%D0%BE%D0%B4%D0%B0).
3. Решение загружено в репозиторий GitHub.
4. Решение опубликовано в GitHub Pages.

## Решение задач
1. Откройте файл `task.js` в вашем редакторе кода и выполните задание.
1. Проверьте соблюдение [кодстайла](https://github.com/netology-code/codestyle/tree/master/js#%D0%BF%D1%80%D0%B0%D0%B2%D0%B8%D0%BB%D0%B0-%D0%BE%D1%84%D0%BE%D1%80%D0%BC%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F-javascript-%D0%BA%D0%BE%D0%B4%D0%B0).
1. Добавьте файл `task.js` в индекс `git` с помощью команды `git add %file-path%`, где `%file-path%` — путь до целевого файла `git add .`.
1. Сделайте коммит, используя команду `git commit -m '%comment%'`, где `%comment%`, — это произвольный комментарий к вашему коммиту `git commit -m 'Задание полностью готово'`.
1. Опубликуйте код в репозиторий, с помощью команды `git push -u origin main`.
1. Пришлите ссылку на репозиторий через личный кабинет на сайте [Нетологии](https://netology.ru/).
1. Пришлите ссылку на страницу GitHub Pages — страницу с автотестами: `https://%USERNAME%.github.io/index`.

**_Никакие файлы прикреплять не нужно._**
