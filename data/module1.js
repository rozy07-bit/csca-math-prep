export const MODULE_1 = {
  id: "module-1",
  title: "Module 1 — Sets and Inequalities",
  description: "Множества и неравенства",
  lessons: [
    {
      id: "lesson-1",
      title: "Lesson 1. Sets",
      theory: "Множество — это совокупность объектов, которые рассматриваются как единое целое. Обозначение: A = {1, 2, 3}. Принадлежность элемента множеству обозначается символом ∈. Например, 2 ∈ A.",
      example: "Если A = {1, 2, 3}, то 2 ∈ A, а 5 ∉ A.",
      question: "If A = {1, 2, 3}, which number belongs to A?",
      options: ["4", "5", "2", "7"],
      answer: 2,
      explanation: "Число 2 содержится в множестве A."
    },
    {
      id: "lesson-2",
      title: "Lesson 2. Set Operations",
      theory: "Объединение A ∪ B содержит элементы обоих множеств. Пересечение A ∩ B содержит только общие элементы. Разность A \\ B содержит элементы A, которые не входят в B.",
      example: "A = {1, 2, 3}, B = {3, 4}. Тогда A ∪ B = {1, 2, 3, 4}, A ∩ B = {3}.",
      question: "If A = {1, 2, 3} and B = {3, 4}, what is A ∩ B?",
      options: ["{1, 2}", "{3}", "{1, 2, 3, 4}", "{4}"],
      answer: 1,
      explanation: "Пересечение содержит только общие элементы. Общий элемент здесь — 3."
    },
    {
      id: "lesson-3",
      title: "Lesson 3. Inequalities",
      theory: "Неравенства показывают, что одно выражение больше или меньше другого. При прибавлении одного числа к обеим частям знак неравенства не меняется. При умножении или делении на отрицательное число знак меняется на противоположный.",
      example: "Если -2x > 6, делим обе части на -2 и меняем знак: x < -3.",
      question: "Solve: -2x > 8.",
      options: ["x > -4", "x < -4", "x > 4", "x < 4"],
      answer: 1,
      explanation: "При делении на -2 знак меняется: x < -4."
    },
    {
      id: "lesson-4",
      title: "Lesson 4. Quadratic Inequalities",
      theory: "Квадратное неравенство содержит выражение вида ax² + bx + c. Сначала найди корни соответствующего уравнения, затем определи, на каких промежутках выражение положительно или отрицательно.",
      example: "x² - 4 > 0. Корни: -2 и 2. Парабола направлена вверх, поэтому решение: x < -2 или x > 2.",
      question: "Solve: x² - 9 > 0.",
      options: ["-3 < x < 3", "x < -3 or x > 3", "x > 3 only", "All real numbers"],
      answer: 1,
      explanation: "Корни -3 и 3. Выражение положительно вне промежутка между корнями."
    }
  ]
};

export const ALL_MODULES = [
  MODULE_1,
  {
    id: "module-2",
    title: "Module 2 — Functions",
    description: "Функции и последовательности",
    lessons: []
  },
  {
    id: "module-3",
    title: "Module 3 — Geometry",
    description: "Геометрия",
    lessons: []
  },
  {
    id: "module-4",
    title: "Module 4 — Probability",
    description: "Вероятность и статистика",
    lessons: []
  }
];
