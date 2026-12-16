const LEARN = { ru: 'Изучаю ', ky: 'Үйрөнөм: ', en: 'Learning ' }
const COMMENT = { ru: '// 2 курс: Programming Java', ky: '// 2-курс: Programming Java', en: '// Year 2: Programming Java' }

// Строки анимированного терминала на главной на выбранном языке
export function getTerminalLines(lang) {
  const learn = LEARN[lang] ?? LEARN.ru
  const comment = COMMENT[lang] ?? COMMENT.ru

  return [
    { id: 1, kind: 'code', tokens: [['comment', comment]] },
    { id: 2, kind: 'code', tokens: [['keyword', 'public class'], ['plain', ' '], ['type', 'Hello'], ['plain', ' {']] },
    { id: 3, kind: 'code', tokens: [['plain', '  '], ['keyword', 'public static void'], ['plain', ' '], ['func', 'main'], ['plain', '('], ['type', 'String'], ['plain', '[] args) {']] },
    { id: 4, kind: 'code', tokens: [['plain', '    '], ['type', 'String'], ['plain', '[] '], ['name', 'skills'], ['plain', ' = {'], ['string', '"Java"'], ['plain', ', '], ['string', '"Android"'], ['plain', ', '], ['string', '"Git"'], ['plain', '};']] },
    { id: 5, kind: 'code', tokens: [['plain', '    '], ['keyword', 'for'], ['plain', ' ('], ['type', 'String'], ['plain', ' '], ['name', 'skill'], ['plain', ' : '], ['name', 'skills'], ['plain', ') {']] },
    { id: 6, kind: 'code', tokens: [['plain', '      '], ['type', 'System'], ['plain', '.out.'], ['func', 'println'], ['plain', '('], ['string', `"${learn}"`], ['plain', ' + '], ['name', 'skill'], ['plain', ');']] },
    { id: 7, kind: 'code', tokens: [['plain', '    }']] },
    { id: 8, kind: 'code', tokens: [['plain', '  }']] },
    { id: 9, kind: 'code', tokens: [['plain', '}']] },
    { id: 10, kind: 'command', tokens: [['plain', 'javac Hello.java && java Hello']] },
    { id: 11, kind: 'output', tokens: [['plain', `${learn}Java`]] },
    { id: 12, kind: 'output', tokens: [['plain', `${learn}Android`]] },
    { id: 13, kind: 'output', tokens: [['plain', `${learn}Git`]] },
  ]
}
