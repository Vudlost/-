// data/quantities.js

window.QUANTITIES = [
  // ================= МЕХАНИКА =================
  {
    id: "length",
    group: "Механика",
    name: "Длина (путь, перемещение)",
    symbol: "L, s",
    baseUnit: "м",
    prefixable: true,
    description: "Протяжённость объекта в пространстве.",
    units: [
      { code: "дюйм", name: "дюйм", factor: 0.0254 },
      { code: "фут", name: "фут", factor: 0.3048 },
      { code: "миля", name: "миля", factor: 1609.344 },
      { code: "а.е.", name: "астрономическая единица", factor: 149597870700 }
    ],
    formula: "s = v · t"
  },
  {
    id: "speed",
    group: "Механика",
    name: "Скорость",
    symbol: "v",
    baseUnit: "м/с",
    prefixable: false,
    description: "Быстрота изменения положения.",
    units: [
      { code: "км/ч", name: "километр в час", factor: 0.2777777777777778 },
      { code: "mph", name: "миля в час (mph)", factor: 0.44704 },
      { code: "узел", name: "узел", factor: 0.5144444444444445 }
    ],
    formula: "v = s / t"
  },
  {
    id: "acceleration",
    group: "Механика",
    name: "Ускорение",
    symbol: "a",
    baseUnit: "м/с²",
    prefixable: false,
    description: "Изменение скорости за единицу времени.",
    units: [
      { code: "g", name: "ускорение свободного падения (g)", factor: 9.80665 },
      { code: "гал", name: "гал", factor: 0.01 }
    ],
    formula: "a = (v - v₀) / t"
  },
  {
    id: "mass",
    group: "Механика",
    name: "Масса",
    symbol: "m",
    baseUnit: "г",
    prefixable: true,
    description: "Мера инертности тела. Базовая единица — грамм.",
    units: [
      { code: "кг", name: "килограмм", factor: 1000 }, // кг не входит в стандартные приставки, добавляем вручную
      { code: "т", name: "тонна", factor: 1000000 },
      { code: "фунт", name: "фунт", factor: 453.59237 },
      { code: "унция", name: "унция", factor: 28.349523125 }
    ],
    formula: "m = ρ · V"
  },
  {
    id: "density",
    group: "Механика",
    name: "Плотность",
    symbol: "ρ",
    baseUnit: "кг/м³",
    prefixable: false,
    description: "Масса единицы объёма.",
    units: [
      { code: "г/см³", name: "грамм на кубический сантиметр", factor: 1000 },
      { code: "г/л", name: "грамм на литр", factor: 1 }
    ],
    formula: "ρ = m / V"
  },
  {
    id: "force",
    group: "Механика",
    name: "Сила (вес тела)",
    symbol: "F, P",
    baseUnit: "Н",
    prefixable: true,
    description: "Мера взаимодействия тел.",
    units: [
      { code: "дин", name: "дина", factor: 0.00001 },
      { code: "кгс", name: "килограмм-сила", factor: 9.80665 }
    ],
    formula: "F = m · a"
  },
  {
    id: "pressure",
    group: "Механика",
    name: "Давление",
    symbol: "p",
    baseUnit: "Па",
    prefixable: true,
    description: "Сила, действующая на единицу площади.",
    units: [
      { code: "бар", name: "бар", factor: 100000 },
      { code: "атм", name: "атмосфера", factor: 101325 },
      { code: "мм рт. ст.", name: "миллиметр ртутного столба", factor: 133.322387415 },
      { code: "psi", name: "фунт на кв. дюйм (psi)", factor: 6894.757293168 }
    ],
    formula: "p = F / S"
  },
  {
    id: "momentum",
    group: "Механика",
    name: "Импульс тела",
    symbol: "p",
    baseUnit: "кг·м/с",
    prefixable: false,
    description: "Произведение массы на скорость.",
    units: [],
    formula: "p = m · v"
  },
  {
    id: "energy",
    group: "Механика",
    name: "Работа и Энергия",
    symbol: "A, E",
    baseUnit: "Дж",
    prefixable: true,
    description: "Способность тела совершать работу.",
    units: [
      { code: "кал", name: "калория", factor: 4.184 },
      { code: "ккал", name: "килокалория", factor: 4184 },
      { code: "Вт·ч", name: "ватт-час", factor: 3600 },
      { code: "эВ", name: "электрон-вольт", factor: 1.602176634e-19 },
      { code: "BTU", name: "британская тепловая единица (BTU)", factor: 1055.06 }
    ],
    formula: "A = F · s"
  },
  {
    id: "power",
    group: "Механика",
    name: "Мощность",
    symbol: "N",
    baseUnit: "Вт",
    prefixable: true,
    description: "Скорость совершения работы.",
    units: [
      { code: "л.с.", name: "лошадиная сила", factor: 735.49875 }
    ],
    formula: "N = A / t"
  },
  {
    id: "torque",
    group: "Механика",
    name: "Момент силы",
    symbol: "M",
    baseUnit: "Н·м",
    prefixable: false,
    description: "Вращающее действие силы.",
    units: [],
    formula: "M = F · d"
  },

  // ================= ГИДРОСТАТИКА =================
  {
    id: "volume",
    group: "Гидростатика",
    name: "Объём",
    symbol: "V",
    baseUnit: "м³",
    prefixable: false,
    description: "Занятое телом пространство.",
    units: [
      { code: "л", name: "литр", factor: 0.001 },
      { code: "мл", name: "миллилитр", factor: 0.000001 },
      { code: "см³", name: "кубический сантиметр", factor: 0.000001 }
    ],
    formula: "V = m / ρ"
  },

  // ================= ТЕПЛОВЫЕ ЯВЛЕНИЯ =================
  {
    id: "temperature",
    group: "Тепловые явления",
    name: "Температура",
    symbol: "T, t",
    baseUnit: "К",
    special: "temperature",
    prefixable: false,
    description: "Мера средней кинетической энергии молекул.",
    units: [
      { code: "°C", name: "градус Цельсия", factor: 1 },
      { code: "°F", name: "градус Фаренгейта", factor: 1 }
    ],
    formula: "T(К) = t(°C) + 273,15"
  },
  {
    id: "heat",
    group: "Тепловые явления",
    name: "Количество теплоты",
    symbol: "Q",
    baseUnit: "Дж",
    prefixable: true,
    description: "Энергия, переданная при теплообмене.",
    units: [],
    formula: "Q = c · m · ΔT"
  },
  {
    id: "specific_heat",
    group: "Тепловые явления",
    name: "Удельная теплоёмкость",
    symbol: "c",
    baseUnit: "Дж/(кг·К)",
    prefixable: false,
    description: "Теплота для нагрева 1 кг вещества на 1 К.",
    units: [],
    formula: "c = Q / (m · ΔT)"
  },
  {
    id: "heat_combustion",
    group: "Тепловые явления",
    name: "Удельная теплота сгорания",
    symbol: "q",
    baseUnit: "Дж/кг",
    prefixable: false,
    description: "Теплота при сгорании 1 кг топлива.",
    units: [],
    formula: "q = Q / m"
  },
  {
    id: "heat_phase",
    group: "Тепловые явления",
    name: "Удельная теплота плавления/парообразования",
    symbol: "λ, L",
    baseUnit: "Дж/кг",
    prefixable: false,
    description: "Теплота для фазового перехода 1 кг вещества.",
    units: [],
    formula: "Q = λ · m"
  },
  {
    id: "internal_energy",
    group: "Тепловые явления",
    name: "Внутренняя энергия",
    symbol: "U",
    baseUnit: "Дж",
    prefixable: true,
    description: "Сумма кинетической и потенциальной энергии молекул.",
    units: [],
    formula: "U = (3/2) · (m/M) · R · T"
  },
  {
    id: "efficiency",
    group: "Тепловые явления",
    name: "КПД",
    symbol: "η",
    baseUnit: "%",
    prefixable: false,
    description: "Отношение полезной работы к затраченной.",
    units: [],
    formula: "η = (A_пол / A_затр) · 100%"
  },

  // ================= ЭЛЕКТРИЧЕСТВО =================
  {
    id: "current",
    group: "Электричество",
    name: "Сила тока",
    symbol: "I",
    baseUnit: "А",
    prefixable: true,
    description: "Заряд, проходящий через поперечное сечение за 1 с.",
    units: [],
    formula: "I = q / t"
  },
  {
    id: "charge",
    group: "Электричество",
    name: "Электрический заряд",
    symbol: "q",
    baseUnit: "Кл",
    prefixable: true,
    description: "Количество электричества.",
    units: [
      { code: "А·ч", name: "ампер-час", factor: 3600 }
    ],
    formula: "q = I · t"
  },
  {
    id: "voltage",
    group: "Электричество",
    name: "Напряжение",
    symbol: "U",
    baseUnit: "В",
    prefixable: true,
    description: "Работа электрического поля по переносу заряда.",
    units: [],
    formula: "U = A / q"
  },
  {
    id: "resistance",
    group: "Электричество",
    name: "Сопротивление",
    symbol: "R",
    baseUnit: "Ом",
    prefixable: true,
    description: "Противодействие проводника току.",
    units: [],
    formula: "R = U / I"
  },
  {
    id: "resistivity",
    group: "Электричество",
    name: "Удельное сопротивление",
    symbol: "ρ",
    baseUnit: "Ом·м",
    prefixable: false,
    description: "Сопротивление проводника единичной длины и сечения.",
    units: [],
    formula: "R = ρ · l / S"
  },
  {
    id: "capacitance",
    group: "Электричество",
    name: "Электроёмкость",
    symbol: "C",
    baseUnit: "Ф",
    prefixable: true,
    description: "Способность накапливать заряд.",
    units: [],
    formula: "C = q / U"
  },
  {
    id: "magnetic_flux",
    group: "Электричество",
    name: "Магнитный поток",
    symbol: "Ф",
    baseUnit: "Вб",
    prefixable: true,
    description: "Поток вектора магнитной индукции.",
    units: [],
    formula: "Ф = B · S · cos(α)"
  },
  {
    id: "magnetic_induction",
    group: "Электричество",
    name: "Магнитная индукция",
    symbol: "B",
    baseUnit: "Тл",
    prefixable: true,
    description: "Силовая характеристика магнитного поля.",
    units: [
      { code: "Гс", name: "гаусс", factor: 0.0001 }
    ],
    formula: "B = F / (I · l)"
  },
  {
    id: "inductance",
    group: "Электричество",
    name: "Индуктивность",
    symbol: "L",
    baseUnit: "Гн",
    prefixable: true,
    description: "Способность создавать магнитный поток.",
    units: [],
    formula: "Ф = L · I"
  },

  // ================= ОПТИКА =================
  {
    id: "wavelength",
    group: "Оптика",
    name: "Длина световой волны",
    symbol: "λ",
    baseUnit: "м",
    prefixable: true,
    description: "Расстояние между двумя гребнями волны.",
    units: [
      { code: "Å", name: "ангстрем", factor: 1e-10 }
    ],
    formula: "λ = c / ν"
  },
  {
    id: "optical_power",
    group: "Оптика",
    name: "Оптическая сила линзы",
    symbol: "D",
    baseUnit: "дптр",
    prefixable: false,
    description: "Величина, обратная фокусному расстоянию.",
    units: [],
    formula: "D = 1 / F"
  },
  {
    id: "focal_length",
    group: "Оптика",
    name: "Фокусное расстояние",
    symbol: "F",
    baseUnit: "м",
    prefixable: true,
    description: "Расстояние от линзы до фокуса.",
    units: [],
    formula: "F = 1 / D"
  },
  {
    id: "speed_of_light",
    group: "Оптика",
    name: "Скорость света",
    symbol: "c",
    baseUnit: "м/с",
    prefixable: false,
    description: "Максимальная скорость передачи информации.",
    units: [],
    formula: "c = 299 792 458 м/с"
  },

  // ================= АТОМНАЯ ФИЗИКА =================
  {
    id: "amu",
    group: "Атомная физика",
    name: "Атомная единица массы",
    symbol: "а.е.м.",
    baseUnit: "г",
    prefixable: true,
    description: "1/12 массы атома углерода-12.",
    units: [],
    formula: "1 а.е.м. ≈ 1,66·10⁻²⁴ г"
  },
  {
    id: "activity",
    group: "Атомная физика",
    name: "Активность распада",
    symbol: "A",
    baseUnit: "Бк",
    prefixable: true,
    description: "Число распадов в секунду.",
    units: [
      { code: "Ки", name: "кюри", factor: 3.7e10 }
    ],
    formula: "A = ΔN / Δt"
  },
  {
    id: "radiation_dose",
    group: "Атомная физика",
    name: "Поглощённая доза",
    symbol: "D",
    baseUnit: "Гр",
    prefixable: true,
    description: "Энергия ионизирующего излучения на единицу массы.",
    units: [
      { code: "рад", name: "рад", factor: 0.01 }
    ],
    formula: "D = E / m"
  }
];