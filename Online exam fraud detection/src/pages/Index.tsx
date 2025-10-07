import { useState } from "react";
import WelcomeScreen from "@/components/WelcomeScreen";
import ExamInterface from "@/components/ExamInterface";
import ResultsDashboard from "@/components/ResultsDashboard";

const Index = () => {
  const [examState, setExamState] = useState<"welcome" | "exam" | "results">("welcome");
  const [examResults, setExamResults] = useState({
    behaviorMetrics: {
      headMovements: 0,
      handMovements: 0,
      eyeMovements: 0,
    },
    plagiarismScore: 0,
    testCasesPassed: 0,
    totalTestCases: 3,
  });

  const handleStartExam = () => {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    }
    setExamState("exam");
  };

  const handleSubmitExam = async (code: string) => {
    // Simulate backend processing
    const results = {
      behaviorMetrics: {
        headMovements: Math.floor(Math.random() * 10),
        handMovements: Math.floor(Math.random() * 15),
        eyeMovements: Math.floor(Math.random() * 20),
      },
      plagiarismScore: Math.floor(Math.random() * 100),
      testCasesPassed: Math.floor(Math.random() * 4),
      totalTestCases: 3,
    };

    setExamResults(results);
    setExamState("results");
    
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };

  return (
    <div className="min-h-screen bg-exam-background">
      {examState === "welcome" && <WelcomeScreen onStart={handleStartExam} />}
      {examState === "exam" && <ExamInterface onSubmit={handleSubmitExam} />}
      {examState === "results" && <ResultsDashboard {...examResults} />}
    </div>
  );
};

export default Index;