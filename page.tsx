'use client';

import { useState } from 'react';
import QuizContainer from '@/components/quiz-container';
import ResultsModal from '@/components/results-modal';
import QuizSelector from '@/components/quiz-selector';
import { quizData, Quiz, QuizState } from '@/lib/quiz-data';

export default function Home() {
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [sectionScores, setSectionScores] = useState<Record<string, { score: number; total: number }>>({});
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    score: 0,
    answers: [],
    completed: false,
    showFeedback: false,
  });

  const handleAnswerQuestion = (answerIndex: number) => {
    if (!currentQuiz) return;

    const question = currentQuiz.questions[quizState.currentQuestion];
    const isCorrect = answerIndex === question.correctAnswerIndex;

    setQuizState(prev => ({
      ...prev,
      showFeedback: true,
      answers: [...prev.answers, { 
        questionIndex: prev.currentQuestion, 
        selectedIndex: answerIndex,
        isCorrect 
      }],
      score: isCorrect ? prev.score + 1 : prev.score,
    }));

    setTimeout(() => {
      setQuizState(prev => {
        const nextQuestion = prev.currentQuestion + 1;
        return {
          ...prev,
          currentQuestion: nextQuestion,
          showFeedback: false,
          completed: nextQuestion === currentQuiz.questions.length,
        };
      });
    }, 3000);
  };

  const handleStartQuiz = (quizId: string) => {
    const quiz = quizData.find(q => q.id === quizId);
    if (quiz) {
      setCurrentQuiz(quiz);
      setQuizState({
        currentQuestion: 0,
        score: 0,
        answers: [],
        completed: false,
        showFeedback: false,
      });
    }
  };

  const handleRestartQuiz = () => {
    if (currentQuiz) {
      setSectionScores(prev => ({
        ...prev,
        [currentQuiz.id]: {
          score: quizState.score,
          total: currentQuiz.questions.length
        }
      }));
    }

    setCurrentQuiz(null);
    setQuizState({
      currentQuestion: 0,
      score: 0,
      answers: [],
      completed: false,
      showFeedback: false,
    });
  };

  if (!currentQuiz) {
    return <QuizSelector onSelectQuiz={handleStartQuiz} sectionScores={sectionScores} />;
  }

  return (
    <>
      <QuizContainer
        quiz={currentQuiz}
        quizState={quizState}
        onAnswer={handleAnswerQuestion}
      />
      {quizState.completed && (
        <ResultsModal
          quiz={currentQuiz}
          score={quizState.score}
          totalQuestions={currentQuiz.questions.length}
          answers={quizState.answers}
          onRestart={handleRestartQuiz}
        />
      )}
    </>
  );
}
