import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { SurveyQuestion as Question } from "@/lib/surveyQuestions";

interface SurveyQuestionProps {
  question: Question;
  selectedOption?: string;
  additionalText?: string;
  onAnswerChange: (questionId: number, selectedOption: string, additionalText?: string) => void;
}

const SurveyQuestion: React.FC<SurveyQuestionProps> = ({
  question,
  selectedOption,
  additionalText,
  onAnswerChange
}) => {
  const [showOtherInput, setShowOtherInput] = React.useState(
    selectedOption === "Other" && question.allowOther
  );

  const handleOptionChange = (value: string) => {
    if (value === "Other" && question.allowOther) {
      setShowOtherInput(true);
      onAnswerChange(question.id, value, additionalText);
    } else {
      setShowOtherInput(false);
      onAnswerChange(question.id, value);
    }
  };

  const handleOtherTextChange = (text: string) => {
    onAnswerChange(question.id, "Other", text);
  };

  return (
    <Card className="w-full animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground flex items-start gap-3">
          <span className="flex-shrink-0 w-8 h-8 bg-gradient-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
            {question.id}
          </span>
          <span className="leading-relaxed">{question.question}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <RadioGroup
          value={selectedOption}
          onValueChange={handleOptionChange}
          className="space-y-3"
        >
          {question.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <RadioGroupItem value={option} id={`${question.id}-${index}`} />
              <Label 
                htmlFor={`${question.id}-${index}`}
                className="cursor-pointer flex-1 text-sm leading-relaxed"
              >
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>
        
        {showOtherInput && (
          <div className="mt-4 animate-slide-up">
            <Label htmlFor={`other-${question.id}`} className="text-sm font-medium text-muted-foreground">
              Please specify:
            </Label>
            <Input
              id={`other-${question.id}`}
              value={additionalText || ''}
              onChange={(e) => handleOtherTextChange(e.target.value)}
              placeholder="Enter your answer..."
              className="mt-2"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SurveyQuestion;