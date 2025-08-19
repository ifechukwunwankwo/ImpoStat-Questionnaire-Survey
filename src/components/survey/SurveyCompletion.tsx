import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Download, BarChart3 } from "lucide-react";

interface SurveyCompletionProps {
  userName: string;
  sessionId: string;
  submissionId: string;
  answeredQuestions: number;
  totalQuestions: number;
  onStartNew: () => void;
}

const SurveyCompletion: React.FC<SurveyCompletionProps> = ({
  userName,
  sessionId,
  submissionId,
  answeredQuestions,
  totalQuestions,
  onStartNew
}) => {
  const completionRate = Math.round((answeredQuestions / totalQuestions) * 100);

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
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
          </div>

          {/* Completion Card */}
          <Card className="text-center animate-fade-in bg-theme-cloud border border-theme-silver/30 shadow-elegant-lg">
            <CardHeader>
              <div className="mx-auto w-16 h-16 bg-theme-charcoal rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-8 w-8 text-theme-cloud" />
              </div>
              <CardTitle className="text-2xl text-theme-charcoal">
                Survey Completed Successfully!
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg text-theme-slate">
                Thank you, <strong className="text-theme-graphite">{userName}</strong>! Your insights are invaluable 
                to building Nigeria's import intelligence platform.
              </p>

              {/* Completion Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-theme-pearl rounded-lg p-4 border border-theme-silver/20">
                  <div className="text-2xl font-bold text-theme-graphite">{answeredQuestions}</div>
                  <div className="text-sm text-theme-slate">Questions Answered</div>
                </div>
                <div className="bg-theme-pearl rounded-lg p-4 border border-theme-silver/20">
                  <div className="text-2xl font-bold text-theme-graphite">{completionRate}%</div>
                  <div className="text-sm text-theme-slate">Completion Rate</div>
                </div>
                <div className="bg-theme-pearl rounded-lg p-4 border border-theme-silver/20">
                  <div className="text-2xl font-bold text-theme-graphite">15 min</div>
                  <div className="text-sm text-theme-slate">Time Invested</div>
                </div>
              </div>

              {/* Submission Details */}
              <div className="bg-gradient-elegant rounded-lg p-6 space-y-3 border border-theme-silver/20">
                <h3 className="text-lg font-semibold text-theme-charcoal">Submission Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-theme-slate">Submission ID:</span>
                    <Badge variant="outline" className="border-theme-ash text-theme-charcoal">{submissionId}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-theme-slate">Session ID:</span>
                    <Badge variant="outline" className="border-theme-ash text-theme-charcoal">{sessionId}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-theme-slate">Submitted:</span>
                    <span className="text-theme-charcoal">{new Date().toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Next Steps */}
              <div className="bg-theme-charcoal/10 border border-theme-charcoal/20 rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold text-theme-charcoal flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  What's Next?
                </h3>
                <ul className="text-sm text-left space-y-2">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-theme-charcoal rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-theme-slate">Your responses will contribute to our AI training dataset</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-theme-charcoal rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-theme-slate">We'll analyze patterns across all importers to generate insights</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-theme-charcoal rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-theme-slate">You'll be notified when ImpoStat platform launches</span>
                  </li>
                </ul>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2 border-theme-slate/30 text-theme-charcoal hover:bg-theme-pearl hover:border-theme-ash transition-elegant"
                >
                  <Download className="h-4 w-4" />
                  Download Certificate
                </Button>
                <Button 
                  onClick={onStartNew} 
                  className="flex items-center gap-2 bg-theme-charcoal hover:bg-theme-graphite text-theme-cloud transition-elegant"
                >
                  Start New Survey
                </Button>
              </div>

              <p className="text-xs text-theme-slate">
                Your data is secure and will only be used for AI training purposes. 
                No personal information will be shared.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SurveyCompletion;