'use client';

import { useState, useEffect } from 'react';
import { Quiz } from '@/lib/quiz-data';
import { playKahoozSound } from '@/lib/sound-effects';

interface ResultsModalProps {
  quiz: Quiz;
  score: number;
  totalQuestions: number;
  answers: Array<{ questionIndex: number; selectedIndex: number; isCorrect: boolean }>;
  onRestart: () => void;
}

export default function ResultsModal({
  quiz,
  score,
  totalQuestions,
  answers,
  onRestart,
}: ResultsModalProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    playKahoozSound();
  }, []);

  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getPerformanceLevel = (pct: number) => {
    if (pct >= 90) return { level: 'Experto', color: 'emerald', icon: '🏆' };
    if (pct >= 80) return { level: 'Avanzado', color: 'blue', icon: '⭐' };
    if (pct >= 70) return { level: 'Competente', color: 'cyan', icon: '✓' };
    if (pct >= 60) return { level: 'Intermedio', color: 'yellow', icon: '→' };
    return { level: 'Principiante', color: 'orange', icon: '📚' };
  };

  const performance = getPerformanceLevel(percentage);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className={`bg-white rounded-2xl shadow-2xl p-8 max-w-3xl w-full text-center my-8 animate-in fade-in zoom-in ${showConfetti ? 'ring-4 ring-yellow-400' : ''}`}>
        
        {/* Celebración */}
        <div className="mb-8 animate-bounce">
          <div className="text-7xl">{performance.icon}</div>
        </div>

        {/* Score Display */}
        <div className="mb-8">
          <div className={`text-6xl font-bold mb-2 text-${performance.color}-600`}>
            {percentage}%
          </div>
          <h2 className={`text-4xl font-bold text-${performance.color}-900 mb-1`}>
            {performance.level}
          </h2>
          <div className={`bg-${performance.color}-50 border-2 border-${performance.color}-200 rounded-lg p-4 inline-block mt-4`}>
            <p className="text-2xl font-bold text-gray-900">{score}/{totalQuestions}</p>
            <p className="text-sm text-gray-600">Respuestas Correctas</p>
          </div>
        </div>

        {/* Performance Message */}
        <p className="text-gray-700 mb-8 text-lg">
          {percentage >= 90 && '¡Excelente! Dominas completamente los conceptos de metabolómica y el eje intestino-cerebro.'}
          {percentage >= 80 && percentage < 90 && 'Muy bien. Tienes un sólido entendimiento del tema. Repasa los conceptos que fallaste.'}
          {percentage >= 70 && percentage < 80 && 'Buen trabajo. Considera revisar los temas con menor desempeño.'}
          {percentage >= 60 && percentage < 70 && 'Tiene potencial. Te recomendamos estudiar más los conceptos fundamentales.'}
          {percentage < 60 && 'Sigue estudiando. Este es un tema complejo; la práctica mejorará tu comprensión.'}
        </p>

        <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Tu Puntuación: {quiz.title}</h3>
          <div className="space-y-2 mb-4">
            <p className="text-sm text-gray-700"><span className="font-bold">Total de preguntas:</span> {totalQuestions}</p>
            <p className="text-sm text-gray-700"><span className="font-bold">Respuestas correctas:</span> {score}</p>
            <p className="text-sm text-gray-700"><span className="font-bold">Respuestas incorrectas:</span> {totalQuestions - score}</p>
            <p className="text-sm text-gray-700"><span className="font-bold">Porcentaje de acierto:</span> {percentage}%</p>
          </div>
          
          <div className="border-t pt-4 mt-4">
            <h4 className="text-md font-bold text-gray-900 mb-3">Análisis Detallado:</h4>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {answers.map((answer, idx) => {
                const question = quiz.questions[idx];
                return (
                  <div key={idx} className={`p-3 rounded border-l-4 ${answer.isCorrect ? 'bg-emerald-50 border-emerald-500' : 'bg-red-50 border-red-500'}`}>
                    <p className="text-xs font-bold text-gray-800 mb-1">Pregunta {idx + 1}: {answer.isCorrect ? '✓ Correcta' : '✗ Incorrecta'}</p>
                    <p className="text-xs text-gray-700 mb-2"><span className="font-semibold">Tu respuesta:</span> {question.answers[answer.selectedIndex]}</p>
                    {!answer.isCorrect && (
                      <p className="text-xs text-gray-700 mb-2"><span className="font-semibold text-emerald-700">Respuesta correcta:</span> {question.answers[question.correctAnswerIndex]}</p>
                    )}
                    <p className="text-xs text-gray-600 italic">{question.explanation}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recommendation */}
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded p-4 mb-8 text-left">
          <p className="text-sm text-blue-900 font-semibold mb-2">Recomendación:</p>
          <p className="text-sm text-blue-800">
            {percentage >= 80 
              ? 'Felicidades. Estás listo para profundizar en temas avanzados de metabolómica clínica.' 
              : 'Revisa las preguntas que fallaste y consulta el material de referencia sobre los temas identificados.'}
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={onRestart}
          className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 shadow-lg"
        >
          Volver al Inicio
        </button>
      </div>
    </div>
  );
}
