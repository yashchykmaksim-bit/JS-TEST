"use strict"
function showTheWeather(temperature, stormWarning, presInOffice, rain, snow, blackIce) {
  let string = "";
  let string2 = ". Добирайтесь общественным транспортом";
  if (!presInOffice) {
    console.log("Оставайтесь дома");
    return "Оставайтесь дома";
  } else {
    if (temperature < -10) {
      string = "Наденьте зимнюю верхнюю одежду";
      if (snow || blackIce) {
        string += string2;
      }
    }
    if (temperature > +15) {
      string = "Наденьте летнюю верхнюю одежду";
      if (rain) {
        string += ". Возьмите зонтик";
      }
    }
    if (temperature > -10 && temperature <= 15) {
      string = "Наденьте демисезонную верхнюю одежду";
      if (snow || blackIce) {
        string += string2;
      }
    }
  }
  return string;
}



//} else if (snow || blackIce || stormWarning) {// иначе если снег или гололёд или штормовое - общественный транспорт
//string2 = "Добирайтесь общественным транспортом";

/*if (snow || blackIce && presInOffice) {
    console.log(`${string} Добирайтесь общественным транспортом`)
} else if (presInOffice && temperature < -10 || snow || blackIce) {
    console.log("Наденьте зимнюю верхнюю одежду")
} else if (temperature > -10 || temperature < +15) {
    let home = "Наденьте демисезонную верхнюю одежду";
    if (snow || blackIce && !presInOffice)
        console.log(`${home} Добирайтесь общественным транспортом`)
} else if (temperature > +15) {
    let summer = "Наденьте летнюю верхнюю одежду";
    if (rain && !presInOffice)
        console.log(`${summer} Возьмите зонтик`);
}*/

/*else {
  console.log(string + string2);
  return string, string2;
}
/*if (snow || blackIce && presInOffice) {
    console.log(`${string} Добирайтесь общественным транспортом`)
} else if (presInOffice && temperature < -10 || snow || blackIce) {
    console.log("Наденьте зимнюю верхнюю одежду")
} else if (temperature > -10 || temperature < +15) {
    let home = "Наденьте демисезонную верхнюю одежду";
    if (snow || blackIce && !presInOffice)
        console.log(`${home} Добирайтесь общественным транспортом`)
} else if (temperature > +15) {
    let summer = "Наденьте летнюю верхнюю одежду";
    if (rain && !presInOffice)
        console.log(`${summer} Возьмите зонтик`);
    if (snow) {
    console.log("Добирайтесь общественным транспортом")
  } if (stormWarning) {
    console.log("Добирайтесь общественным транспортом")
  } if (blackIce) {
    console.log("Добирайтесь общественным транспортом")
  } else if (temperature < -10) {
    console.log("Наденьте зимнюю верхнюю одежду");
  }
 
}*/


/*
Реализуем следующий рекомендательный алгоритм:
Если температура ниже -30, или температура выше +30, или штормовое предупреждение и не обязательно быть в офисе, то рекомендация Оставайтесь дома
Если температура ниже -10, то рекомендация Наденьте зимнюю верхнюю одежду
Если температура от -10 до +15, то рекомендуем Наденьте демисезонную верхнюю одежду
Если температура выше +15, то рекомендуем Наденьте летнюю верхнюю одежду
Если на улице снег или гололед и мы не остаемся дома, то дополните рекомендацию фразой Добирайтесь общественным транспортом
Если на улице дождь и мы не остаемся дома, то дополните рекомендацию фразой Возьмите зонтик
Реализовать через ф-ию с параметром - объект, который содержит свойства со значениями: температура - простое число; остальные булевы значения. Результат (выделено жирным) выводить в консоль.
 
Из гифки:
темп 0, больше ничего не выбрано (типа false) сообщение: Наденьте демисезонную верхнюю одежду
темп 0, штормовое - Оставайтесь дома
темп 0, штормовое, обязательно быть в офисе - Наденьте демисезонную верхнюю одежду
темп -40, штормовое, обязательно быть в офисе - Наденьте зимнюю верхнюю одежду
 
 
После долгих и мучительных раздумий, пришёл к таким выводам:
  диапазона температур и видов одежды по 3: < -10 (хоть до минус бесконечность) - зимняя верхняя одежда; < +15 >= -10 - демисезонная верхняя одежда; >= +15 - верхняя летняя одежда (хоть до плюс бесконечности).
  при условии не обязательно быть в офисе - вообще никуда не ходим. Типа же только рекомендации ходить/не ходить в офис, а не вообще по улице гулять
  так называемой защиты от дурака - нет. Т.е. не чётко проверяем при какой температуре может быть дождь/снег/гололёд. Всё из-за тех же не точных диапазонов температур. Средний диапазон слишком большой - < +15 >= -10. При "больших" минусах то конечно дождя быть не может, но вот с гололёдом в диапазон попасть сложнее, отнесём его как раз к этому среднему, следовательно дождь сюда уже не впихнёшь. Дождь оставим выше +15.
*/
// temperature - температура
// stormWarning - штормовое предупреждение true
// snow  - снег true
// blackIce - гололедица true
// rain - дождь true
// presInOffice - обязательно быть в офисе true

//function showTheWeather(temperature, stormWarning, presInOffice, rain, snow, blackIce) {
// свой код пиши ниже

//return;     // обязан возвращать из ф-ии итоговую строку, для работы тестов


// это не обязательный блок, чисто для наглядности в консоле
showTheWeather(-40, true, false, false, false, false) // Оставайтесь дома
showTheWeather(-40, false, false, false, false, false) // Оставайтесь дома
showTheWeather(-20, true, false, false, false, false) // Оставайтесь дома
showTheWeather(-20, false, false, false, false, false) // Оставайтесь дома
showTheWeather(5, true, false, false, false, false) // Оставайтесь дома
showTheWeather(5, false, false, false, false, false) // Оставайтесь дома
showTheWeather(20, true, false, false, false, false) // Оставайтесь дома
showTheWeather(20, true, false, true, false, false) // Оставайтесь дома
showTheWeather(20, false, false, false, false, false) // Оставайтесь дома
showTheWeather(20, false, false, true, false, false) // Оставайтесь дома
showTheWeather(40, true, false, false, false, false) // Оставайтесь дома
showTheWeather(40, true, false, true, false, false) // Оставайтесь дома
showTheWeather(40, false, false, true, false, false) // Оставайтесь дома
showTheWeather(-40, true, true, false, false, false) // Наденьте зимнюю верхнюю одежду
showTheWeather(-40, true, true, false, false, true) // Наденьте зимнюю верхнюю одежду. Добирайтесь общественным транспортом
showTheWeather(-40, true, true, false, true, false) // Наденьте зимнюю верхнюю одежду. Добирайтесь общественным транспортом
showTheWeather(-40, false, true, false, false, false) // Наденьте зимнюю верхнюю одежду
showTheWeather(-40, false, true, false, false, true) // Наденьте зимнюю верхнюю одежду. Добирайтесь общественным транспортом
showTheWeather(-40, false, true, false, true, false) // Наденьте зимнюю верхнюю одежду. Добирайтесь общественным транспортом
showTheWeather(-20, true, true, false, false, false) // Наденьте зимнюю верхнюю одежду
showTheWeather(-20, false, true, false, false, false) // Наденьте зимнюю верхнюю одежду
showTheWeather(5, true, true, false, false, false) // Наденьте демисезонную верхнюю одежду
showTheWeather(5, true, true, false, false, true) // Наденьте демисезонную верхнюю одежду. Добирайтесь общественным транспортом
showTheWeather(5, true, true, false, true, false) // Наденьте демисезонную верхнюю одежду. Добирайтесь общественным транспортом
showTheWeather(5, true, true, false, true, true) // Наденьте демисезонную верхнюю одежду. Добирайтесь общественным транспортом
showTheWeather(5, false, true, false, false, false) // Наденьте демисезонную верхнюю одежду
showTheWeather(5, false, true, false, true, false) // Наденьте демисезонную верхнюю одежду. Добирайтесь общественным транспортом
showTheWeather(5, false, true, false, false, true) // Наденьте демисезонную верхнюю одежду. Добирайтесь общественным транспортом
showTheWeather(5, false, true, false, true, true) // Наденьте демисезонную верхнюю одежду. Добирайтесь общественным транспортом
showTheWeather(20, true, true, false, false, false) // Наденьте летнюю верхнюю одежду
showTheWeather(20, true, true, true, false, false) // Наденьте летнюю верхнюю одежду. Возьмите зонтик
showTheWeather(20, false, true, false, false, false) // Наденьте летнюю верхнюю одежду
showTheWeather(20, false, true, true, false, false) // Наденьте летнюю верхнюю одежду. Возьмите зонтик
showTheWeather(40, true, true, false, false, false) // Наденьте летнюю верхнюю одежду
showTheWeather(40, true, true, true, false, false) // Наденьте летнюю верхнюю одежду. Возьмите зонтик
showTheWeather(40, false, true, false, false, false) // Наденьте летнюю верхнюю одежду
showTheWeather(40, false, true, true, false, false) // Наденьте летнюю верхнюю одежду. Возьмите зонтик
