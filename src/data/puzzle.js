// Уровни мини-игры «Собери программу». solutions — все правильные порядки строк.
const MAIN_OPEN = ['public class Main {', '  public static void main(String[] args) {']
const MAIN_CLOSE = ['  }', '}']

export const puzzleLevels = [
  {
    id: 1,
    goal: {
      ru: 'Выведи на экран приветствие колледжу',
      ky: 'Экранга колледжге салам чыгар',
      en: 'Print a greeting to the college',
    },
    solutions: [[...MAIN_OPEN, '    System.out.println("Hello, E|C!");', ...MAIN_CLOSE]],
    output: ['Hello, E|C!'],
  },
  {
    id: 2,
    goal: {
      ru: 'Посчитай от 1 до 3 с помощью цикла',
      ky: 'Цикл менен 1ден 3кө чейин сана',
      en: 'Count from 1 to 3 with a loop',
    },
    solutions: [
      [
        ...MAIN_OPEN,
        '    for (int i = 1; i <= 3; i++) {',
        '      System.out.println(i);',
        '    }',
        ...MAIN_CLOSE,
      ],
    ],
    output: ['1', '2', '3'],
  },
  {
    id: 3,
    goal: {
      ru: 'Найди сумму чисел в массиве',
      ky: 'Массивдеги сандардын суммасын тап',
      en: 'Find the sum of the numbers in an array',
    },
    solutions: [
      [
        'int[] nums = {3, 5, 7};',
        'int sum = 0;',
        'for (int n : nums) {',
        '  sum += n;',
        '}',
        'System.out.println(sum);',
      ],
      [
        'int sum = 0;',
        'int[] nums = {3, 5, 7};',
        'for (int n : nums) {',
        '  sum += n;',
        '}',
        'System.out.println(sum);',
      ],
    ],
    output: ['15'],
  },
]
