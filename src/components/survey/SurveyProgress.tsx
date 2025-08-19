import React from 'react';
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";

interface SurveyProgressProps {
  currentQuestion: number;
  totalQuestions: number;
  answeredQuestions: number;
}

const SurveyProgress: React.FC<SurveyProgressProps> = ({
  currentQuestion,
  totalQuestions,
  answeredQuestions
}) => {
  const progressPercentage = (answeredQuestions / totalQuestions) * 100;
  const currentProgress = (currentQuestion / totalQuestions) * 100;

  return (
    <Card className="sticky top-4 z-10 bg-background/95 backdrop-blur-sm">
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="font-medium text-foreground">
              Question {currentQuestion} of {totalQuestions}
            </span>
            <span className="text-muted-foreground">
              {answeredQuestions} answered
            </span>
          </div>
          
          <div className="space-y-2">
            <Progress value={currentProgress} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{Math.round(progressPercentage)}% complete</span>
              <span>
                {answeredQuestions >= 15 ? '✅ Ready to submit' : `${15 - answeredQuestions} more required`}
              </span>
            </div>
          </div>

          {answeredQuestions >= 15 && (
            <div className="text-xs text-success font-medium animate-pulse-slow">
              🎉 You can now submit your survey!
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SurveyProgress;