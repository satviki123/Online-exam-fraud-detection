from flask import Flask, request, jsonify
from flask_cors import CORS
import subprocess
import tempfile
import os

app = Flask(__name__)
CORS(app)

@app.route('/api/run-code', methods=['POST'])
def run_code():
    try:
        code = request.json.get('code')
        
        # Create a temporary file to store the code
        with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False) as f:
            # Add test runner code
            test_runner = """
import sys

def run_test_case(a, b, expected):
    try:
        result = add_numbers(a, b)
        return str(result) == expected, str(result)
    except Exception as e:
        return False, str(e)

# Get input from stdin
input_str = input().strip()
a, b = map(int, input_str.split(','))

# Run the test case
passed, output = run_test_case(a, b, sys.argv[1])
print(output)
sys.exit(0 if passed else 1)
"""
            f.write(code + "\n" + test_runner)
            temp_file = f.name
        
        # Test cases
        test_cases = [
            {'input': '5, 3', 'expected': '8'},
            {'input': '-1, 1', 'expected': '0'},
            {'input': '0, 0', 'expected': '0'}
        ]
        
        all_passed = True
        results = []
        
        for test in test_cases:
            try:
                process = subprocess.run(
                    ['python', temp_file, test['expected']],
                    input=test['input'],
                    text=True,
                    capture_output=True,
                    timeout=5
                )
                
                output = process.stdout.strip()
                if process.returncode == 0:
                    results.append({
                        'passed': True,
                        'input': test['input'],
                        'expected': test['expected'],
                        'output': output
                    })
                else:
                    all_passed = False
                    results.append({
                        'passed': False,
                        'input': test['input'],
                        'expected': test['expected'],
                        'output': output
                    })
                    
            except subprocess.TimeoutExpired:
                all_passed = False
                results.append({
                    'passed': False,
                    'input': test['input'],
                    'error': 'Timeout'
                })
            except Exception as e:
                all_passed = False
                results.append({
                    'passed': False,
                    'input': test['input'],
                    'error': str(e)
                })
        
        # Clean up temporary file
        os.unlink(temp_file)
        
        return jsonify({
            'success': all_passed,
            'results': results
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)