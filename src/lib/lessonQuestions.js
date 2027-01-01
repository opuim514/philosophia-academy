export const QUESTION_SCHEMA = {
  type: 'object',
  properties: {
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          question: { type: 'string' },
          options: { type: 'array', items: { type: 'string' } },
          correct_answer: { type: 'string' },
          explanation: { type: 'string' },
        },
        required: ['question', 'options', 'correct_answer', 'explanation'],
      },
    },
  },
  required: ['questions'],
}

export function cleanQuestions(list = []) {
  if (!Array.isArray(list)) return []

  return list
    .filter(
      item =>
        item &&
        item.question &&
        Array.isArray(item.options) &&
        item.options.length >= 3 &&
        item.options.includes(item.correct_answer)
    )
    .map(item => {
      const correctAnswer = String(item.correct_answer)
      const options = item.options.map(String).slice(0, 4)

      if (!options.includes(correctAnswer)) {
        options[options.length - 1] = correctAnswer
      }

      return {
        question: String(item.question),
        type: 'multiple-choice',
        options,
        correct_answer: correctAnswer,
        explanation: item.explanation ? String(item.explanation) : '',
      }
    })
}
