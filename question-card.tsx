'use client';

import { useState, useEffect } from 'react';
import { Question } from '@/lib/quiz-data';
import { playCorrectSound, playIncorrectSound } from '@/lib/sound-effects';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onSelectAnswer: (answerIndex: number) => void;
  showFeedback: boolean;
  selectedAnswerIndex?: number;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onSelectAnswer,
  showFeedback,
  selectedAnswerIndex,
}: QuestionCardProps) {
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    setAnswered(false);
  }, [questionNumber]);

  const handleSelectAnswer = (index: number) => {
    if (!answered) {
      setAnswered(true);
      onSelectAnswer(index);
      
      if (index === question.correctAnswerIndex) {
        playCorrectSound();
      } else {
        playIncorrectSound();
      }
    }
  };

  const isCorrect = showFeedback && selectedAnswerIndex === question.correctAnswerIndex;
  const isIncorrect = showFeedback && selectedAnswerIndex !== question.correctAnswerIndex && selectedAnswerIndex !== undefined;

  return (
    <div className="bg-white rounded-xl shadow-2xl p-8 max-w-3xl mx-auto">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-1 rounded-full">
            Pregunta {questionNumber} de {totalQuestions}
          </span>
          <span className="text-sm font-semibold text-gray-500">
            {Math.round((questionNumber / totalQuestions) * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Text */}
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 leading-tight text-balance">
        {question.text}
      </h2>

      {/* Answer Options */}
      <div className="space-y-3 mb-8">
        {question.answers.map((answer, index) => {
          const isThisCorrect = index === question.correctAnswerIndex;
          const isThisSelected = index === selectedAnswerIndex;
          const shouldHighlight = showFeedback && (isThisCorrect || (isThisSelected && isIncorrect));
          
          return (
            <button
              key={index}
              onClick={() => handleSelectAnswer(index)}
              disabled={answered}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all font-medium text-lg ${
                isThisSelected
                  ? isCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 scale-102 shadow-lg'
                    : 'border-red-500 bg-red-50 text-red-900 scale-102 shadow-lg'
                  : isThisCorrect && showFeedback
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : 'border-gray-200 bg-gray-50 text-gray-900 hover:border-blue-300 cursor-pointer'
              } ${answered && !isThisSelected && !isThisCorrect ? 'opacity-50' : ''} disabled:cursor-not-allowed`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 font-bold transition-all ${
                  isThisSelected
                    ? isCorrect
                      ? 'border-emerald-500 bg-emerald-500 shadow-lg scale-125'
                      : 'border-red-500 bg-red-500 shadow-lg scale-125'
                    : isThisCorrect && showFeedback
                    ? 'border-emerald-500 bg-emerald-500'
                    : 'border-gray-300'
                }`}>
                  {isThisSelected && isCorrect && <span className="text-white">✓</span>}
                  {isThisSelected && isIncorrect && <span className="text-white">✗</span>}
                  {isThisCorrect && showFeedback && !isThisSelected && <span className="text-white">✓</span>}
                </div>
                <span className="flex-1">{answer}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback Section */}
      {showFeedback && (
        <div className={`rounded-lg p-6 border-l-4 ${
          isCorrect 
            ? 'bg-emerald-50 border-emerald-500 shadow-md' 
            : 'bg-red-50 border-red-500 shadow-md'
        } animate-in fade-in slide-in-from-bottom-4 duration-300`}>
          <div className="flex items-start gap-3">
            <div className={`text-3xl ${isCorrect ? 'animate-bounce' : ''}`}>
              {isCorrect ? '✓' : '✗'}
            </div>
            <div className="flex-1">
              <h3 className={`font-bold mb-2 text-lg ${isCorrect ? 'text-emerald-900' : 'text-red-900'}`}>
                {isCorrect ? '¡Correcto!' : 'Incorrecto'}
              </h3>
              <p className={`text-sm leading-relaxed ${isCorrect ? 'text-emerald-800' : 'text-red-800'}`}>
                {question.explanation}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Auto-advance message */}
      {showFeedback && (
        <div className="mt-6 text-center text-sm text-gray-500 animate-pulse">
          Siguiente pregunta en 3 segundos...
        </div>
      )}
    </div>
  );
}
