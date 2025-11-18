'use client';

import { Quiz, QuizState } from '@/lib/quiz-data';
import QuestionCard from './question-card';
import BacteriaAnimation from './bacteria-animation';

interface QuizContainerProps {
  quiz: Quiz;
  quizState: QuizState;
  onAnswer: (answerIndex: number) => void;
}

export default function QuizContainer({ quiz, quizState, onAnswer }: QuizContainerProps) {
  if (quizState.currentQuestion >= quiz.questions.length) {
    return null;
  }

  const currentQuestion = quiz.questions[quizState.currentQuestion];
  const progressPercentage = ((quizState.currentQuestion + 1) / quiz.questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-cyan-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-end mb-6">
          <BacteriaAnimation size="small" />
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-blue-900">{quiz.title}</h1>
              <p className="text-blue-700 mt-1">{quiz.description}</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md border border-blue-200">
              <p className="text-sm text-gray-600 font-semibold">Puntuación Actual</p>
              <p className="text-3xl font-bold text-blue-600">{quizState.score}/{quizState.currentQuestion}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-gray-700">Progreso</span>
              <span className="text-sm font-semibold text-gray-700">
                Pregunta {quizState.currentQuestion + 1} de {quiz.questions.length}
              </span>
            </div>
            <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={quizState.currentQuestion + 1}
          totalQuestions={quiz.questions.length}
          onSelectAnswer={onAnswer}
          showFeedback={quizState.showFeedback}
          selectedAnswerIndex={
            quizState.answers[quizState.currentQuestion]?.selectedIndex
          }
        />
      </div>
    </div>
  );
}
