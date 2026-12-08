export const MODULE_1 = {
  id: 1,
  title: "Algebra Fundamentals",
  titleRu: "Основы алгебры",
  description: "Learn algebraic expressions, equations and inequalities.",
  descriptionRu: "Изучение алгебраических выражений, уравнений и неравенств.",

  lessons: [
    {
      id: 1,
      title: "Algebraic Expressions",
      titleRu: "Алгебраические выражения",
      theory: [
        "An algebraic expression is a mathematical phrase containing numbers, variables and operations.",
        "A variable is a letter that represents an unknown or changing number.",
        "A coefficient is the number multiplying a variable.",
        "Like terms have the same variables raised to the same powers. They can be combined."
      ],
      theoryRu: [
        "Алгебраическое выражение — это математическая запись, содержащая числа, переменные и математические операции.",
        "Переменная — это буква, обозначающая неизвестное или изменяющееся число.",
        "Коэффициент — число, которое умножается на переменную.",
        "Подобные слагаемые имеют одинаковые переменные в одинаковых степенях. Их можно складывать и вычитать."
      ],
      terms: [
        { en: "Variable", zh: "变量", ru: "Переменная" },
        { en: "Coefficient", zh: "系数", ru: "Коэффициент" },
        { en: "Expression", zh: "代数式", ru: "Выражение" },
        { en: "Like terms", zh: "同类项", ru: "Подобные слагаемые" }
      ],
      questions: [
        {
          question: "What is the coefficient of x in 7x + 3?",
          questionZh: "在 7x + 3 中，x 的系数是多少？",
          options: ["3", "7", "x", "10"],
          answer: 1,
          explanation: "The coefficient is the number multiplying the variable x. It is 7.",
          explanationRu: "Коэффициент — это число перед переменной x. Здесь это 7."
        },
        {
          question: "Simplify: 3x + 5x.",
          questionZh: "化简：3x + 5x。",
          options: ["8", "8x", "15x", "2x"],
          answer: 1,
          explanation: "Add the coefficients: 3 + 5 = 8. The result is 8x.",
          explanationRu: "Складываем коэффициенты: 3 + 5 = 8. Получаем 8x."
        }
      ]
    },

    {
      id: 2,
      title: "Linear Equations",
      titleRu: "Линейные уравнения",
      theory: [
        "An equation is a mathematical statement that two expressions are equal.",
        "The solution of an equation is the value of the variable that makes the equation true.",
        "To solve an equation, perform the same operation on both sides.",
        "Always check your answer by substituting it into the original equation."
      ],
      theoryRu: [
        "Уравнение — это математическое равенство двух выражений.",
        "Решение уравнения — значение переменной, при котором равенство становится верным.",
        "При решении уравнения нужно выполнять одинаковые действия с обеими его частями.",
        "Всегда проверяй ответ, подставляя его в исходное уравнение."
      ],
      terms: [
        { en: "Equation", zh: "方程", ru: "Уравнение" },
        { en: "Solution", zh: "解", ru: "Решение" },
        { en: "Unknown", zh: "未知数", ru: "Неизвестная" },
        { en: "Equal sign", zh: "等号", ru: "Знак равенства" }
      ],
      questions: [
        {
          question: "Solve: x + 5 = 12.",
          questionZh: "解方程：x + 5 = 12。",
          options: ["5", "6", "7", "17"],
          answer: 2,
          explanation: "Subtract 5 from both sides: x = 12 - 5 = 7.",
          explanationRu: "Вычитаем 5 из обеих частей: x = 12 - 5 = 7."
        },
        {
          question: "Solve: 3x = 21.",
          questionZh: "解方程：3x = 21。",
          options: ["6", "7", "8", "9"],
          answer: 1,
          explanation: "Divide both sides by 3: x = 21 / 3 = 7.",
          explanationRu: "Делим обе части на 3: x = 21 / 3 = 7."
        }
      ]
    },

    {
      id: 3,
      title: "Linear Inequalities",
      titleRu: "Линейные неравенства",
      theory: [
        "An inequality compares two expressions using symbols such as <, >, ≤ and ≥.",
        "The solution of an inequality is a set of values that makes it true.",
        "You can add or subtract the same number on both sides without changing the inequality sign.",
        "When multiplying or dividing both sides by a negative number, reverse the inequality sign."
      ],
      theoryRu: [
        "Неравенство сравнивает два выражения с помощью знаков <, >, ≤ и ≥.",
        "Решение неравенства — множество значений, при которых оно верно.",
        "При сложении или вычитании одного и того же числа из обеих частей знак неравенства не меняется.",
        "При умножении или делении обеих частей на отрицательное число знак неравенства меняется на противоположный."
      ],
      terms: [
        { en: "Inequality", zh: "不等式", ru: "Неравенство" },
        { en: "Greater than", zh: "大于", ru: "Больше" },
        { en: "Less than", zh: "小于", ru: "Меньше" },
        { en: "Solution set", zh: "解集", ru: "Множество решений" }
      ],
      questions: [
        {
          question: "Solve: x + 3 > 8.",
          questionZh: "解不等式：x + 3 > 8。",
          options: ["x > 5", "x < 5", "x > 11", "x < 11"],
          answer: 0,
          explanation: "Subtract 3 from both sides. Therefore, x > 5.",
          explanationRu: "Вычитаем 3 из обеих частей. Получаем x > 5."
        },
        {
          question: "Solve: -2x > 6.",
          questionZh: "解不等式：-2x > 6。",
          options: ["x > -3", "x < -3", "x > 3", "x < 3"],
          answer: 1,
          explanation: "Divide by -2 and reverse the inequality sign. Therefore, x < -3.",
          explanationRu: "Делим на -2 и меняем знак неравенства на противоположный. Получаем x < -3."
        }
      ]
    }
  ]
};

export const ALL_MODULES = [MODULE_1];
