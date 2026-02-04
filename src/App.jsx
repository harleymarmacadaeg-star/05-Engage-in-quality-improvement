import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, CheckCircle, AlertTriangle, Users, ClipboardList, Star, FileEdit, XCircle, Printer, MessageCircle, Copy } from 'lucide-react';

// --- CONFIGURATION ---
// UPDATED: Using messenger.com is more secure and avoids the "Not Private" error
const TEACHER_MESSENGER_LINK = "https://www.messenger.com/t/harleymar.macadaeg"; 

// --- SLIDE 1: Title Slide ---
const TitleSlide = () => (
  <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
    <div className="bg-blue-600 p-4 rounded-full mb-4">
      <ClipboardList size={64} className="text-white" />
    </div>
    <h1 className="text-5xl font-bold text-blue-400 tracking-tight">
      Process Improvement & Monitoring
    </h1>
    <h2 className="text-2xl text-gray-300">TVL / ICT CSS - Unit of Competency 3</h2>
    <div className="mt-8 bg-gray-800 p-6 rounded-lg border border-gray-700 max-w-2xl">
      <h3 className="text-xl font-semibold text-white mb-4">Learning Objectives:</h3>
      <ul className="text-left space-y-2 text-gray-300">
        <li className="flex items-center"><CheckCircle size={20} className="text-green-400 mr-2"/> <strong>LO 3.1:</strong> Participate in process improvement procedures</li>
        <li className="flex items-center"><CheckCircle size={20} className="text-green-400 mr-2"/> <strong>LO 3.2:</strong> Carry out work regarding process improvement</li>
        <li className="flex items-center"><CheckCircle size={20} className="text-green-400 mr-2"/> <strong>LO 3.3:</strong> Monitor performance & quality (Customer Satisfaction)</li>
      </ul>
    </div>
  </div>
);

// --- SLIDE 2: Motivation ---
const MotivationSlide = () => (
  <div className="h-full flex flex-col justify-center px-10">
    <h2 className="text-3xl font-bold text-yellow-400 mb-8">Scenario: The "Slow" Computer Shop</h2>
    <div className="flex gap-8 items-center">
      <div className="flex-1 bg-red-900/30 p-6 rounded-xl border border-red-500/50">
        <h3 className="text-xl font-bold text-red-300 flex items-center mb-3">
          <AlertTriangle className="mr-2"/> The Problem
        </h3>
        <p className="text-lg text-gray-300 mb-4">
          A customer brings in a laptop for reformatting. You promised it would be done in 2 hours.
          It took 5 hours because you couldn't find your bootable USB drive, and the internet was slow.
        </p>
        <p className="font-bold text-white">The customer is angry and leaves a 1-star review.</p>
      </div>
      <div className="flex-1 space-y-4">
        <p className="text-xl text-gray-200">Questions to ponder:</p>
        <ul className="list-disc pl-6 space-y-2 text-lg text-gray-400">
          <li>Was this a "skill" problem or a "process" problem?</li>
          <li>How could organizing your tools (USB drives) have saved time?</li>
          <li>Does one unhappy customer really matter?</li>
        </ul>
      </div>
    </div>
  </div>
);

// --- SLIDE 3: Process Improvement ---
// --- SLIDE 3: Process Improvement (UPDATED WITH DEFINITIONS) ---
const ProcessSlide = () => (
  <div className="h-full px-10 py-8">
    <h2 className="text-4xl font-bold text-blue-400 mb-6">1. Process Improvement Procedures</h2>
    <div className="grid grid-cols-2 gap-8 h-[75%]">
      
      {/* Left Column: Theory */}
      <div className="space-y-6">
        <div className="bg-gray-800 p-5 rounded-lg border-l-4 border-blue-500">
          <h3 className="text-xl font-bold text-white mb-2">Definition</h3>
          <p className="text-gray-300">
            The proactive task of identifying, analyzing, and improving existing business processes 
            to meet new quotas or standards of quality.
          </p>
        </div>
        <div className="bg-gray-800 p-5 rounded-lg border-l-4 border-green-500">
          <h3 className="text-xl font-bold text-white mb-2">Purpose</h3>
          <ul className="list-disc pl-5 text-gray-300 space-y-1">
            <li>Reduce waste (Time, Money, Effort)</li>
            <li>Improve Quality (Less errors)</li>
            <li>Ensure Consistency (Same result every time)</li>
          </ul>
        </div>
      </div>

      {/* Right Column: 5S Method (Definitions + Examples) */}
      <div className="bg-blue-900/20 p-6 rounded-xl border border-blue-500/30 overflow-y-auto">
        <h3 className="text-2xl font-bold text-blue-300 mb-4 sticky top-0 bg-gray-900/80 backdrop-blur-sm py-2">
          Real World Example: The 5S Method
        </h3>
        <div className="space-y-4">
          
          <div>
            <div className="flex items-center text-white font-bold text-lg">
              <span className="bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
              Sort (Seiri)
            </div>
            <p className="text-gray-400 text-sm ml-11 mb-1">Definition: Remove unnecessary items from the workspace.</p>
            <p className="text-green-400 text-sm ml-11 italic">Example: Separate functional RAM from broken RAM.</p>
          </div>

          <div>
            <div className="flex items-center text-white font-bold text-lg">
              <span className="bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">2</span>
              Set in Order (Seiton)
            </div>
            <p className="text-gray-400 text-sm ml-11 mb-1">Definition: Arrange necessary items for easy access.</p>
            <p className="text-green-400 text-sm ml-11 italic">Example: Label boxes for "For Repair", "Done", "Pull-out".</p>
          </div>

          <div>
            <div className="flex items-center text-white font-bold text-lg">
              <span className="bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">3</span>
              Shine (Seiso)
            </div>
            <p className="text-gray-400 text-sm ml-11 mb-1">Definition: Clean and inspect the work area regularly.</p>
            <p className="text-green-400 text-sm ml-11 italic">Example: Clean the workbench daily.</p>
          </div>

          <div>
            <div className="flex items-center text-white font-bold text-lg">
              <span className="bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">4</span>
              Standardize (Seiketsu)
            </div>
            <p className="text-gray-400 text-sm ml-11 mb-1">Definition: Create rules to maintain the first 3 S's.</p>
            <p className="text-green-400 text-sm ml-11 italic">Example: Create a checklist for reformatting.</p>
          </div>

          <div>
            <div className="flex items-center text-white font-bold text-lg">
              <span className="bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">5</span>
              Sustain (Shitsuke)
            </div>
            <p className="text-gray-400 text-sm ml-11 mb-1">Definition: Stick to the rules and make it a habit.</p>
            <p className="text-green-400 text-sm ml-11 italic">Example: Do this every single day.</p>
          </div>

        </div>
      </div>
    </div>
  </div>
);

// --- SLIDE 4: Monitoring ---
const MonitoringSlide = () => {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="h-full px-10 py-8">
      <h2 className="text-4xl font-bold text-green-400 mb-2">2. Monitoring Performance</h2>
      <p className="text-gray-400 mb-6">How do we know if we are doing a good job? We ask!</p>
      
      <div className="grid grid-cols-2 gap-10">
        <div className="space-y-4">
          <h3 className="text-2xl text-white">Feedback Channels</h3>
          <div className="bg-gray-800 p-4 rounded-lg flex items-center">
            <Users className="text-blue-400 mr-4" />
            <div>
              <h4 className="font-bold">Customer Feedback Forms</h4>
              <p className="text-sm text-gray-400">Surveys after service completion.</p>
            </div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg flex items-center">
            <ClipboardList className="text-purple-400 mr-4" />
            <div>
              <h4 className="font-bold">Supervisor Rating Sheets</h4>
              <p className="text-sm text-gray-400">Performance appraisal (Accuracy, Speed, Attitude).</p>
            </div>
          </div>
        </div>

        {/* Interactive Demo */}
        <div className="bg-white text-gray-900 p-6 rounded-xl shadow-2xl">
          <h3 className="text-xl font-bold mb-4 border-b pb-2">Demo: Client Satisfaction Form</h3>
          {!submitted ? (
            <div className="space-y-4">
              <p>How would you rate our tech support today?</p>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    size={32} 
                    className={`cursor-pointer ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
              <textarea placeholder="Comments (Optional)" className="w-full border p-2 rounded mt-2 text-sm" />
              <button 
                onClick={() => setSubmitted(true)}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full font-bold"
              >
                Submit Feedback
              </button>
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckCircle size={48} className="text-green-500 mx-auto mb-2" />
              <h4 className="text-xl font-bold">Thank You!</h4>
              <p className="text-gray-600">Your feedback helps us improve our process.</p>
              <button onClick={() => {setSubmitted(false); setRating(0)}} className="text-blue-500 text-sm mt-4 underline">Reset Demo</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- SLIDE 5: Quality ---
const QualitySlide = () => (
  <div className="h-full px-10 py-8">
    <h2 className="text-4xl font-bold text-purple-400 mb-6">3. Checking Quality Output</h2>
    <div className="flex gap-8">
      <div className="w-1/2">
        <img 
  src="/quality-check.jpg" 
  alt="Technician checking motherboard" 
  className="rounded-xl shadow-lg border-2 border-gray-700 opacity-80"
/>
      </div>
      <div className="w-1/2 space-y-6">
        <div>
          <h3 className="text-2xl font-bold text-white">What is "Quality Output"?</h3>
          <p className="text-gray-300 text-lg">It means the product or service meets the <span className="text-yellow-400 font-bold">specifications</span> and customer <span className="text-yellow-400 font-bold">expectations</span>.</p>
        </div>
        <div className="bg-gray-800 p-5 rounded-lg border-l-4 border-purple-500">
          <h3 className="text-xl font-bold text-white mb-2">Quality Check Example (Cabling)</h3>
          <ul className="list-decimal pl-5 text-gray-300 space-y-2">
            <li><strong>Visual Inspection:</strong> Are the wires exposed? Is the crimping tight?</li>
            <li><strong>Functionality Test:</strong> Use a LAN Tester. Do all 8 lights blink?</li>
            <li><strong>Stress Test:</strong> Does the connection drop when the cable is moved?</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

// --- SLIDE 6: Interactive Worksheet ---
// --- SLIDE 6: Interactive Worksheet (FIXED) ---
const WorksheetSlide = () => {
  const [studentName, setStudentName] = useState('');
  const [formData, setFormData] = useState({
    s1: '', s2: '', s3: '', s4: '', s5: '',
    scenario_q1: '', scenario_q2: '',
    quality1: '', quality2: '', quality3: '',
    exit_ticket: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const correct5S = { s1: 'sort', s2: 'set', s3: 'shine', s4: 'standardize', s5: 'sustain' };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getStatusIcon = (inputKey) => {
    if (!isSubmitted) return null;
    const val = formData[inputKey].trim().toLowerCase();
    if (val.includes(correct5S[inputKey])) return <CheckCircle size={18} className="text-green-400 ml-2" />;
    return <XCircle size={18} className="text-red-400 ml-2" />;
  };

  const handleMessengerSubmit = async () => {
    const textData = `
Student: ${studentName || 'Anonymous'}

-- WORK SHEET ANSWERS --
I. SCENARIO
1. Problem: ${formData.scenario_q1}
2. Rule: ${formData.scenario_q2}

II. 5S
1. ${formData.s1}
2. ${formData.s2}
3. ${formData.s3}
4. ${formData.s4}
5. ${formData.s5}

III. QUALITY
1. Visual: ${formData.quality1}
2. Func: ${formData.quality2}
3. Stress: ${formData.quality3}

IV. EXIT TICKET
${formData.exit_ticket}
    `;

    try {
      await navigator.clipboard.writeText(textData);
      setIsSubmitted(true);
      alert("✅ Answers Copied!\n\nI will now open Messenger.\nPlease PASTE your answers there.");
      window.open(TEACHER_MESSENGER_LINK, '_blank');
    } catch (err) {
      alert("⚠️ Copy failed. Please take a screenshot instead.");
      setIsSubmitted(true);
    }
  };

  return (
    <div className="h-full px-8 py-6 overflow-y-auto bg-gray-900 scrollbar-hide">
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-700">
        <div className="flex items-center">
          <FileEdit className="text-teal-400 mr-3" size={32} />
          <div>
            <h2 className="text-3xl font-bold text-white">Student Worksheet</h2>
            <p className="text-gray-400 text-sm">Please fill in your details.</p>
          </div>
        </div>
        <button onClick={() => window.print()} className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded flex items-center text-sm">
          <Printer size={16} className="mr-2"/> Save as PDF (Backup)
        </button>
      </div>

      <div className="mb-6">
        <label className="block text-white font-bold mb-2">Student Name:</label>
        <input 
          type="text" 
          value={studentName} 
          onChange={(e) => setStudentName(e.target.value)} 
          placeholder="Enter your full name"
          className="w-full md:w-1/2 p-3 rounded bg-gray-800 border border-gray-600 text-white"
        />
      </div>

      <div className="space-y-6 pb-20">
        {/* Section 1 */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-bold text-teal-400 mb-4">I. Scenario Analysis</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 text-sm mb-1">1. Was the "Slow Computer" problem caused by lack of Skill or Process?</label>
              <textarea name="scenario_q1" value={formData.scenario_q1} onChange={handleChange} disabled={isSubmitted} className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white text-sm" rows="2" />
            </div>
            <div>
              <label className="block text-gray-300 text-sm mb-1">2. As a manager, what ONE rule would you implement?</label>
              <textarea name="scenario_q2" value={formData.scenario_q2} onChange={handleChange} disabled={isSubmitted} className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white text-sm" rows="2" />
            </div>
          </div>
        </div>

        {/* Section 2 - 5S */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-bold text-teal-400 mb-4">II. The 5S Method</h3>
          <div className="grid gap-3">
            {[
              { id: 's1', hint: 'Separate functional parts from broken parts.' },
              { id: 's2', hint: 'Label boxes (e.g., "For Repair").' },
              { id: 's3', hint: 'Clean the workbench daily.' },
              { id: 's4', hint: 'Create a checklist for everyone to follow.' },
              { id: 's5', hint: 'Do this consistently every day.' }
            ].map((item, idx) => (
              <div key={item.id} className="flex items-center">
                <span className="w-8 font-bold text-gray-400">{idx + 1}.</span>
                <input type="text" name={item.id} placeholder={`S_________`} value={formData[item.id]} onChange={handleChange} disabled={isSubmitted} className="bg-gray-900 border border-gray-600 rounded p-2 text-white w-40 mr-4" />
                <span className="text-sm text-gray-400 flex-1 italic hidden md:block">{item.hint}</span>
                {getStatusIcon(item.id)}
              </div>
            ))}
          </div>
        </div>

        {/* Section 3 - Quality (RESTORED) */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-bold text-teal-400 mb-4">III. Quality Checklist (Network Cable)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1">1. Visual Check</label>
              <input type="text" name="quality1" onChange={handleChange} disabled={isSubmitted} className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white" placeholder="What do you look for?" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">2. Functionality Check</label>
              <input type="text" name="quality2" onChange={handleChange} disabled={isSubmitted} className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white" placeholder="Tool used?" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">3. Stress Test</label>
              <input type="text" name="quality3" onChange={handleChange} disabled={isSubmitted} className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white" placeholder="How to test?" />
            </div>
          </div>
        </div>

        {/* Section 4 - Exit Ticket (RESTORED) */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-bold text-teal-400 mb-4">IV. Exit Ticket</h3>
          <p className="text-gray-300 text-sm mb-2">Why is "Customer Satisfaction" the most important metric?</p>
          <textarea name="exit_ticket" onChange={handleChange} disabled={isSubmitted} className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white" rows="3" />
        </div>

        {/* Submit Button Area */}
        {!isSubmitted ? (
          <button 
            onClick={handleMessengerSubmit}
            disabled={!studentName}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg shadow-lg text-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
          >
            <MessageCircle className="mr-3" /> Submit to Messenger
          </button>
        ) : (
          <div className="text-center p-6 bg-blue-900/30 border border-blue-500 rounded-lg animate-pulse">
            <h3 className="text-2xl font-bold text-blue-400 flex items-center justify-center mb-2">
              <Copy className="mr-2"/> Answers Copied!
            </h3>
            <p className="text-white text-lg mb-4">
              1. We opened Messenger for you.<br/>
              2. Please <strong>PASTE</strong> your answers there and hit Send.
            </p>
            <button onClick={() => setIsSubmitted(false)} className="mt-4 text-sm text-gray-400 hover:text-white underline">Edit Answers</button>
          </div>
        )}
      </div>
    </div>
  );
};

// --- SLIDE 7: Final Assessment (10 Questions) ---
const AssessmentSlide = () => {
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  // 10 Questions Aligned to CSS NC II
  const questions = [
    { id: 1, q: "1. What is the primary goal of Process Improvement?", options: ["Increase work hours", "Reduce waste and errors", "Make the job harder", "Ignore customer complaints"], correct: "Reduce waste and errors" },
    { id: 2, q: "2. In 5S, what does 'Shine' mean?", options: ["Buy new lights", "Polish the floor only", "Clean the workspace daily", "Wear shiny clothes"], correct: "Clean the workspace daily" },
    { id: 3, q: "3. In 5S, separating functional tools from broken ones is called:", options: ["Sort", "Set in Order", "Sustain", "Standardize"], correct: "Sort" },
    { id: 4, q: "4. Which tool is best for checking the Quality of a crimped LAN cable?", options: ["Multi-tester", "LAN Tester", "Crimping Tool", "Flashlight"], correct: "LAN Tester" },
    { id: 5, q: "5. Who provides feedback on your performance?", options: ["Customers only", "Supervisors only", "Suppliers only", "Customers, Supervisors, and Peers"], correct: "Customers, Supervisors, and Peers" },
    { id: 6, q: "6. If a customer is angry because the service was slow, this is a:", options: ["Hardware problem", "Process or Workflow problem", "Software problem", "Customer attitude problem"], correct: "Process or Workflow problem" },
    { id: 7, q: "7. 'Quality Output' means the product meets:", options: ["The cheapest price", "The quickest time", "Customer expectations and specs", "Only the manager's opinion"], correct: "Customer expectations and specs" },
    { id: 8, q: "8. What is a 'Visual Inspection' in quality control?", options: ["Using a microscope", "Checking for physical damage with eyes", "Asking the customer", "Reading the manual"], correct: "Checking for physical damage with eyes" },
    { id: 9, q: "9. In 5S, making the process a consistent habit is called:", options: ["Sort", "Shine", "Sustain", "Set in Order"], correct: "Sustain" },
    { id: 10, q: "10. Why do we monitor performance?", options: ["To fire employees", "To ensure customer satisfaction", "To increase prices", "To save electricity"], correct: "To ensure customer satisfaction" }
  ];

  const handleSelect = (id, option) => {
    setAnswers({ ...answers, [id]: option });
  };

  const score = questions.filter(q => answers[q.id] === q.correct).length;

  const handleMessengerResult = () => {
    setShowResult(true);
    
    // Create text for clipboard
    const resultText = `
Student: ${studentName || 'Anonymous'}
-- QUIZ RESULT --
Score: ${score} / 10
Status: ${score >= 7 ? "PASSED" : "NEEDS REVIEW"}
    `;

    // Copy and Open
    navigator.clipboard.writeText(resultText).then(() => {
      window.open(TEACHER_MESSENGER_LINK, '_blank');
    });
  };

  return (
    <div className="h-full px-10 py-8 overflow-y-auto bg-gray-900 scrollbar-hide">
      <h2 className="text-3xl font-bold text-orange-400 mb-6">Final Assessment (10 Pts)</h2>
      
      <div className="mb-6 max-w-4xl mx-auto">
        <label className="block text-white font-bold mb-2">Student Name:</label>
        <input 
          type="text" 
          value={studentName} 
          onChange={(e) => setStudentName(e.target.value)} 
          placeholder="Enter your full name before starting"
          className="w-full md:w-1/2 p-3 rounded bg-gray-800 border border-gray-600 text-white"
        />
      </div>

      <div className="space-y-6 max-w-4xl mx-auto pb-20">
        {questions.map((q) => (
          <div key={q.id} className="bg-gray-800 p-5 rounded-lg border border-gray-700">
            <p className="font-bold text-lg mb-3 text-white">{q.q}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleSelect(q.id, opt)}
                  className={`p-3 rounded text-left transition-colors ${
                    answers[q.id] === opt 
                      ? 'bg-blue-600 text-white font-bold shadow-md' 
                      : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                  disabled={showResult}
                >
                  {opt}
                </button>
              ))}
            </div>
            {showResult && (
              <div className={`mt-3 text-sm font-bold p-2 rounded ${answers[q.id] === q.correct ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'}`}>
                {answers[q.id] === q.correct ? "✅ Correct!" : `❌ Incorrect. Answer: ${q.correct}`}
              </div>
            )}
          </div>
        ))}
        
        {!showResult ? (
          <button 
            onClick={handleMessengerResult}
            disabled={Object.keys(answers).length < 10 || !studentName}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold w-full text-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed mb-10 flex justify-center items-center"
          >
            <MessageCircle className="mr-3" /> Submit Score to Messenger
          </button>
        ) : (
          <div className="text-center p-8 bg-blue-900/30 border-2 border-blue-500 rounded-lg mb-10 animate-pulse">
            <h3 className="text-4xl font-bold text-white mb-2">Score: {score} / 10</h3>
            <p className="text-gray-400 mb-4">{score >= 7 ? "Competent! Great job." : "Please review the slides."}</p>
            
            <div className="bg-gray-800 p-4 rounded text-left text-sm text-gray-300 mx-auto max-w-md">
              <p className="font-bold text-white mb-2"><Copy className="inline w-4 h-4"/> Result copied to clipboard!</p>
              <p>Please <strong>PASTE</strong> into the Messenger window that just opened.</p>
            </div>

            <button onClick={() => {setShowResult(false); setAnswers({})}} className="text-blue-400 underline mt-4">Retake Quiz</button>
          </div>
        )}
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

const slides = [
  TitleSlide,
  MotivationSlide,
  ProcessSlide,
  MonitoringSlide,
  QualitySlide,
  WorksheetSlide,
  AssessmentSlide
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(curr => curr + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(curr => curr - 1);
  };

  const CurrentSlideComponent = slides[currentSlide];
  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className="w-screen h-screen bg-gray-900 flex flex-col">
      {/* Top Bar */}
      <div className="h-16 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-6 flex-shrink-0">
        <h1 className="text-white font-bold text-lg">TVL/ICT Lesson: Unit 3</h1>
        <div className="text-gray-400 text-sm">Slide {currentSlide + 1} of {slides.length}</div>
      </div>

      {/* Slide Area */}
      <div className="flex-1 overflow-hidden relative">
        <CurrentSlideComponent />
      </div>

      {/* Navigation Bar */}
      <div className="h-20 bg-gray-800 border-t border-gray-700 flex items-center justify-between px-10 flex-shrink-0">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="flex items-center text-white bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600 disabled:opacity-50"
        >
          <ChevronLeft className="mr-2" /> Previous
        </button>

        {/* Progress Bar */}
        <div className="w-1/3 bg-gray-700 h-2 rounded-full overflow-hidden hidden md:block">
          <div className="bg-blue-500 h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>

        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="flex items-center text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-500 disabled:opacity-50"
        >
          Next <ChevronRight className="ml-2" />
        </button>
      </div>
    </div>
  );
}

export default App;