import { Card } from "@/components/ui/card";
import { AlertTriangle, Check, X, BarChart } from "lucide-react";

interface ResultsDashboardProps {
  behaviorMetrics: {
    headMovements: number;
    handMovements: number;
    eyeMovements: number;
  };
  plagiarismScore: number;
  testCasesPassed: number;
  totalTestCases: number;
}

const ResultsDashboard = ({
  behaviorMetrics,
  plagiarismScore,
  testCasesPassed,
  totalTestCases,
}: ResultsDashboardProps) => {
  return (
    <div className="min-h-screen bg-exam-background p-8 animate-fade-in">
      <Card className="max-w-4xl mx-auto bg-white/80 backdrop-blur-sm shadow-lg p-8">
        <h1 className="text-3xl font-semibold text-exam-text text-center mb-8">
          Examination Report
        </h1>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="p-6 border border-exam-card">
            <h2 className="text-xl font-semibold text-exam-text mb-4 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-exam-accent" />
              Behavioral Analysis
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-exam-muted">Head Movements</span>
                <span className="font-mono text-exam-text">{behaviorMetrics.headMovements}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-exam-muted">Hand Movements</span>
                <span className="font-mono text-exam-text">{behaviorMetrics.handMovements}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-exam-muted">Eye Movements</span>
                <span className="font-mono text-exam-text">{behaviorMetrics.eyeMovements}</span>
              </div>
            </div>
          </Card>

          <Card className="p-6 border border-exam-card">
            <h2 className="text-xl font-semibold text-exam-text mb-4 flex items-center gap-2">
              <BarChart className="w-6 h-6 text-exam-accent" />
              Code Analysis
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-exam-muted">Plagiarism Detection</span>
                <span className="font-mono text-exam-text">{plagiarismScore}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-exam-muted">Test Cases Passed</span>
                <span className="font-mono text-exam-text">
                  {testCasesPassed}/{totalTestCases}
                </span>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex justify-center gap-4">
          <div className="flex items-center gap-2 text-green-500">
            <Check className="w-5 h-5" />
            <span>Exam Completed</span>
          </div>
          {plagiarismScore > 30 && (
            <div className="flex items-center gap-2 text-red-500">
              <X className="w-5 h-5" />
              <span>High Plagiarism Detected</span>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default ResultsDashboard;