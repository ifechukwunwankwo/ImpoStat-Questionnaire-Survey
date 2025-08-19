import React, { useState, useEffect } from 'react';
import { surveyQuestions } from "@/lib/surveyQuestions";
import SurveyQuestion from "./SurveyQuestion";
import SurveyProgress from "./SurveyProgress";
import SurveyNavigation from "./SurveyNavigation";
import SurveyCompletion from "./SurveyCompletion";
import LandingPage from "@/components/landing/LandingPage";
import { useToast } from "@/hooks/use-toast";

interface SurveyAnswer {
  questionId: number;
  selectedOption: string;
  additionalText?: string;
}

const SurveyContainer: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState<Map<number, SurveyAnswer>>(new Map());
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [user, setUser] = useState<{ username: string; email: string } | null>(null);
  const [sessionId] = useState(`survey-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
  const [isCompleted, setIsCompleted] = useState(false);
  const [submissionId, setSubmissionId] = useState<string>('');
  const { toast } = useToast();

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (answers.size > 0) {
        handleSave();
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [answers]);

  const scrollToQuestionTop = () => {
    const questionContainer = document.querySelector('[data-question-container]');
    if (questionContainer) {
      questionContainer.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  const handleAnswerChange = (questionId: number, selectedOption: string, additionalText?: string) => {
    const newAnswers = new Map(answers);
    newAnswers.set(questionId, { questionId, selectedOption, additionalText });
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < surveyQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeout(scrollToQuestionTop, 100);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1);
      setTimeout(scrollToQuestionTop, 100);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate save to backend
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSaving(false);
    toast({
      title: "Progress Saved",
      description: "Your survey progress has been saved successfully.",
    });
  };

  const handleSubmit = async () => {
    if (answers.size < 15) {
      toast({
        title: "Incomplete Survey",
        description: "Please answer at least 15 questions before submitting.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate submission to backend
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newSubmissionId = `IMPOSTAT-${Date.now()}`;
    setSubmissionId(newSubmissionId);
    setIsSubmitting(false);
    setIsCompleted(true);
    
    toast({
      title: "Survey Submitted Successfully!",
      description: `Thank you for your participation. Submission ID: ${newSubmissionId}`,
      variant: "default",
    });

    setTimeout(scrollToQuestionTop, 100);
  };

  const handleStartSurvey = (userData: { username: string; email: string }) => {
    setUser(userData);
    toast({
      title: "Welcome!",
      description: `Hello ${userData.username}! You can start the survey now.`,
    });
  };

  const handleStartNew = () => {
    setIsCompleted(false);
    setCurrentQuestion(1);
    setAnswers(new Map());
    setSubmissionId('');
    setTimeout(scrollToQuestionTop, 100);
  };

  // Show landing page if user is not authenticated
  if (!user) {
    return <LandingPage onStartSurvey={handleStartSurvey} />;
  }

  // Show completion screen if survey is completed
  if (isCompleted) {
    return (
      <SurveyCompletion
        userName={user.username}
        sessionId={sessionId}
        submissionId={submissionId}
        answeredQuestions={answers.size}
        totalQuestions={surveyQuestions.length}
        onStartNew={handleStartNew}
      />
    );
  }

  const currentQuestionData = surveyQuestions.find(q => q.id === currentQuestion);
  const currentAnswer = answers.get(currentQuestion);

  if (!currentQuestionData) {
    return <div>Question not found</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        <div data-question-container className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="text-center space-y-4 mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-6 bg-nigeria-dark rounded-sm"></div>
              <div className="w-8 h-6 bg-nigeria-light border-2 border-nigeria-dark rounded-sm"></div>
              <div className="w-8 h-6 bg-nigeria-dark rounded-sm"></div>
            </div>
            <h1 className="text-4xl font-bold text-theme-graphite">
              ImpoStat Business Survey
            </h1>
            <p className="text-lg text-theme-charcoal max-w-2xl mx-auto">
              Welcome {user.username}! Help us understand Nigeria's import landscape.
              Your insights will power our AI-driven import intelligence platform.
            </p>
            <div className="text-sm text-theme-slate">
              Session ID: <code className="bg-theme-pearl text-theme-ash border border-theme-silver px-2 py-1 rounded">{sessionId}</code>
            </div>
          </div>

          {/* Progress */}
          <SurveyProgress
            currentQuestion={currentQuestion}
            totalQuestions={surveyQuestions.length}
            answeredQuestions={answers.size}
          />

          {/* Current Question */}
          <SurveyQuestion
            question={currentQuestionData}
            selectedOption={currentAnswer?.selectedOption}
            additionalText={currentAnswer?.additionalText}
            onAnswerChange={handleAnswerChange}
          />

          {/* Navigation */}
          <SurveyNavigation
            currentQuestion={currentQuestion}
            totalQuestions={surveyQuestions.length}
            answeredQuestions={answers.size}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onSave={handleSave}
            onSubmit={handleSubmit}
            isSaving={isSaving}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </div>
  );
};

export default SurveyContainer;