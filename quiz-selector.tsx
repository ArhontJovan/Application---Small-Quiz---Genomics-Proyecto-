'use client';

import { Quiz, quizData } from '@/lib/quiz-data';
import BacteriaAnimation from './bacteria-animation';

interface QuizSelectorProps {
  onSelectQuiz: (quizId: string) => void;
  sectionScores?: Record<string, { score: number; total: number }>;
}

export default function QuizSelector({ onSelectQuiz, sectionScores }: QuizSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-blue-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="text-center max-w-6xl w-full">
        <div className="flex justify-center mb-8">
          <BacteriaAnimation size="medium" />
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-blue-900 mb-4">Metabolómica Quiz</h1>
        <p className="text-xl text-blue-700 mb-2">Eje Intestino-Cerebro y Salud Mental</p>
        <p className="text-lg text-blue-600 mb-12">
          Prueba tus conocimientos con 60+ preguntas sobre metabolitos, microbiota, clínica y neuropsiquiatría
        </p>

        {/* Quiz Selection Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {quizData.map((quiz) => {
            const score = sectionScores?.[quiz.id];
            const hasScore = score && score.total > 0;
            const percentage = hasScore ? Math.round((score.score / score.total) * 100) : 0;

            return (
              <button
                key={quiz.id}
                onClick={() => onSelectQuiz(quiz.id)}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 text-left border-2 border-blue-200 hover:border-blue-500 hover:scale-105 duration-300 flex flex-col"
              >
                <h2 className="text-xl font-bold text-blue-900 mb-3">{quiz.title}</h2>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-1">{quiz.description}</p>

                {/* Score Badge if completed */}
                {hasScore && (
                  <div className={`mb-4 p-3 rounded-lg ${percentage >= 70 ? 'bg-emerald-50' : 'bg-yellow-50'}`}>
                    <p className={`text-sm font-bold ${percentage >= 70 ? 'text-emerald-700' : 'text-yellow-700'}`}>
                      Tu puntuación: {score.score}/{score.total} ({percentage}%)
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="inline-block bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {quiz.questions.length} preguntas
                  </span>
                  <span className="text-blue-500 font-bold">→</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 rounded-lg p-6 max-w-2xl mx-auto border-l-4 border-blue-500">
          <p className="text-sm text-blue-700">
            <span className="font-bold">Cómo funciona:</span> Selecciona un tema para comenzar. Responde cada pregunta y recibe retroalimentación inmediata. Al finalizar cada sección, verás tu puntuación y análisis detallado.
          </p>
        </div>
      </div>
    </div>
  );
}
