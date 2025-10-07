import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Monitor, Clock, Code, AlertTriangle } from "lucide-react";

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  return (
    <div className="min-h-screen bg-exam-background flex items-center justify-center p-4 animate-fade-in">
      <Card className="max-w-2xl w-full bg-white/80 backdrop-blur-sm shadow-lg p-8">
        <h1 className="text-3xl font-semibold text-exam-text text-center mb-8">
          Online Coding Examination
        </h1>
        
        <div className="grid gap-6 mb-8">
          <div className="flex items-start gap-4">
            <Monitor className="w-6 h-6 text-exam-accent mt-1" />
            <div>
              <h3 className="font-medium text-exam-text">Proctored Examination</h3>
              <p className="text-exam-muted">
                Your webcam will be enabled to ensure exam integrity through AI-powered monitoring.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <Clock className="w-6 h-6 text-exam-accent mt-1" />
            <div>
              <h3 className="font-medium text-exam-text">30 Minutes Duration</h3>
              <p className="text-exam-muted">
                Complete the coding challenge within the allocated time limit.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <Code className="w-6 h-6 text-exam-accent mt-1" />
            <div>
              <h3 className="font-medium text-exam-text">Python Programming</h3>
              <p className="text-exam-muted">
                Solve the problem using Python with our feature-rich code editor.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-exam-accent mt-1" />
            <div>
              <h3 className="font-medium text-exam-text">Important Notice</h3>
              <p className="text-exam-muted">
                The exam will run in full-screen mode. Attempting to exit or use restricted functions will be recorded.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <Button
            onClick={onStart}
            className="bg-exam-accent hover:bg-exam-accent/90 text-white px-8 py-2 rounded-full transition-all duration-200 transform hover:scale-105"
          >
            Start Examination
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default WelcomeScreen;