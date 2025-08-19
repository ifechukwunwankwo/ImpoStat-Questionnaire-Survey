import React from 'react';
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Save, Send } from "lucide-react";

interface SurveyNavigationProps {
  currentQuestion: number;
  totalQuestions: number;
  answeredQuestions: number;
  onPrevious: () => void;
  onNext: () => void;
  onSave: () => void;
  onSubmit: () => void;
  isSaving: boolean;
  isSubmitting: boolean;
}

const SurveyNavigation: React.FC<SurveyNavigationProps> = ({
  currentQuestion,
  totalQuestions,
  answeredQuestions,
  onPrevious,
  onNext,
  onSave,
  onSubmit,
  isSaving,
  isSubmitting
}) => {
  const canSubmit = answeredQuestions >= 15;
  const isFirstQuestion = currentQuestion === 1;
  const isLastQuestion = currentQuestion === totalQuestions;

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center p-6 bg-gradient-elegant rounded-lg shadow-elegant border border-theme-silver/20">
      <div className="flex gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={onPrevious}
          disabled={isFirstQuestion}
          className="flex items-center gap-2 border-theme-slate/30 text-theme-charcoal hover:bg-theme-pearl hover:border-theme-ash transition-elegant disabled:bg-theme-cloud disabled:text-theme-silver"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
                
        <Button
          variant="outline"
          size="sm"
          onClick={onNext}
          disabled={isLastQuestion}
          className="flex items-center gap-2 border-theme-slate/30 text-theme-charcoal hover:bg-theme-pearl hover:border-theme-ash transition-elegant disabled:bg-theme-cloud disabled:text-theme-silver"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={onSave}
          disabled={isSaving}
          className="flex items-center gap-2 text-theme-slate hover:bg-theme-pearl hover:text-theme-charcoal transition-elegant"
        >
          <Save className="h-4 w-4" />
          {isSaving ? 'Saving...' : 'Save Progress'}
        </Button>

        {canSubmit && (
          <Button
            size="sm"
            onClick={onSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-theme-charcoal hover:bg-theme-graphite text-theme-cloud border border-theme-ash/20 shadow-elegant transition-elegant"
          >
            <Send className="h-4 w-4" />
            {isSubmitting ? 'Submitting...' : 'Submit Survey'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default SurveyNavigation;