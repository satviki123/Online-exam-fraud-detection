import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Play, Clock, CheckCircle2, XCircle } from "lucide-react";
import Webcam from "react-webcam";
import { Resizable } from "re-resizable";
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { dracula } from '@uiw/codemirror-theme-dracula';

interface ExamInterfaceProps {
  onSubmit: (code: string) => void;
}

interface TestResult {
  passed: boolean;
  input: string;
  expected: string;
  output?: string;
  error?: string;
}

const ExamInterface = ({ onSubmit }: ExamInterfaceProps) => {
  const [code, setCode] = useState(`def add_numbers(a: int, b: int) -> int:
    # Write your code here to add two numbers
    # Return the sum of a and b
    pass`);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [webcamPosition, setWebcamPosition] = useState({ x: 20, y: 20 });
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const webcamRef = useRef<Webcam>(null);

  useEffect(() => {
    // Monitor fullscreen changes
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        toast.error("Please return to full screen mode to continue the exam", {
          duration: Infinity,
          onDismiss: () => {
            document.documentElement.requestFullscreen();
          },
        });
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    // Prevent text selection
    document.body.style.userSelect = 'none';
    
    // Prevent copy/paste
    const preventCopyPaste = (e: ClipboardEvent) => {
      e.preventDefault();
      toast.error("Copy/Paste is not allowed during the exam");
    };
    
    document.addEventListener('copy', preventCopyPaste);
    document.addEventListener('paste', preventCopyPaste);
    document.addEventListener('cut', preventCopyPaste);
    
    // Prevent right-click
    const preventRightClick = (e: MouseEvent) => {
      e.preventDefault();
      toast.error("Right-click is disabled during the exam");
    };
    
    document.addEventListener('contextmenu', preventRightClick);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          onSubmit(code);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
      document.body.style.userSelect = '';
      document.removeEventListener('copy', preventCopyPaste);
      document.removeEventListener('paste', preventCopyPaste);
      document.removeEventListener('cut', preventCopyPaste);
      document.removeEventListener('contextmenu', preventRightClick);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [code, onSubmit]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handleRunCode = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/run-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        toast.success("All test cases passed successfully!");
      } else {
        toast.error("Some test cases failed. Please check your code.");
      }
      
      setTestResults(result.results);
    } catch (error) {
      toast.error("Failed to run code. Please ensure the backend server is running.");
      console.error("Error running code:", error);
    }
  };

  const questionText = `Problem: Sum of Two Numbers

Write a function that takes two integers as input and returns their sum.

Function Signature:
def add_numbers(a: int, b: int) -> int:
    # Your code here

Input Constraints:
- -1000 ≤ a, b ≤ 1000

Sample Test Cases:
1. Input: a = 5, b = 3
   Output: 8
   
2. Input: a = -1, b = 1
   Output: 0
   
3. Input: a = 0, b = 0
   Output: 0`;

  return (
    <div className="min-h-screen bg-exam-background p-4 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2 text-exam-text">
          <Clock className="w-5 h-5" />
          <span className="font-mono text-lg">
            {formatTime(timeLeft)}
          </span>
        </div>
        <Button
          onClick={() => onSubmit(code)}
          className="bg-exam-accent hover:bg-exam-accent/90 text-white"
        >
          Submit Exam
        </Button>
      </div>

      <div className="grid grid-cols-[1fr,auto,1fr] gap-4 h-[calc(100vh-8rem)]">
        <div className="space-y-4">
          <Card className="p-6 overflow-auto">
            <h2 className="text-xl font-semibold mb-4 text-exam-text">Problem Statement</h2>
            <pre className="whitespace-pre-wrap font-mono text-sm text-exam-text">
              {questionText}
            </pre>
          </Card>
          
          {testResults.length > 0 && (
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4 text-exam-text">Test Results</h2>
              <div className="space-y-3">
                {testResults.map((result, index) => (
                  <Card key={index} className={`p-4 border-l-4 ${result.passed ? 'border-l-green-500' : 'border-l-red-500'}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Test Case {index + 1}</span>
                      {result.passed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <div className="mt-2 text-sm space-y-1">
                      <p>Input: {result.input}</p>
                      <p>Expected: {result.expected}</p>
                      {result.output && <p>Output: {result.output}</p>}
                      {result.error && <p className="text-red-500">Error: {result.error}</p>}
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          )}
        </div>

        <Separator orientation="vertical" />

        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-exam-text">Code Editor</h2>
            <Button
              onClick={handleRunCode}
              className="bg-exam-accent hover:bg-exam-accent/90 text-white"
              size="sm"
            >
              <Play className="w-4 h-4 mr-2" />
              Run Code
            </Button>
          </div>
          
          <CodeMirror
            value={code}
            height="calc(100vh - 16rem)"
            theme={dracula}
            extensions={[python()]}
            onChange={(value) => setCode(value)}
            className="border rounded-md"
          />
        </Card>
      </div>

      <div
        style={{
          position: "fixed",
          top: webcamPosition.y,
          left: webcamPosition.x,
          zIndex: 50,
          cursor: "move",
        }}
        draggable
        onDragEnd={(e) => {
          setWebcamPosition({
            x: e.clientX,
            y: e.clientY,
          });
        }}
      >
        <Resizable
          defaultSize={{ width: 320, height: 240 }}
          minWidth={200}
          minHeight={150}
          maxWidth={400}
          maxHeight={300}
        >
          <Webcam
            ref={webcamRef}
            mirrored
            className="rounded-lg shadow-lg w-full h-full"
          />
        </Resizable>
      </div>
    </div>
  );
};

export default ExamInterface;