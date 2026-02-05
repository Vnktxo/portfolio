import React, { useState, useEffect, useRef } from 'react';

// Vocabulary: 'Type' defines the shape of our data.
type LogEntry = {
  command?: string; // What the user typed
  output?: string;  // What the "system" responded with
};

const App = () => {
  const [history, setHistory] = useState<LogEntry[]>([
    { output: "Arch Linux TTY - Welcome back, guest." },
    { output: "Type 'help' to see available commands." }
  ]);
  const [input, setInput] = useState("");

  // Vocabulary: 'useRef' allows us to touch the actual DOM element (the input) directly.
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the focus on the input field at all times.
  useEffect(() => {
    inputRef.current?.focus();
  }, [history]);

  const handleCommand = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      const trimmedInput = input.trim().toLowerCase();
      let response = "";

      // Vocabulary: This is a 'Command Parser' (very basic logic).
      if (trimmedInput === "ls") {
        response = "projects  skills  about_me.md  contact";
      } else if (trimmedInput === "clear") {
        setHistory([]);
        setInput("");
        return;
      } else if (trimmedInput === "skills") {
          response =
         `Programming Languages: Python, TypeScript, JavaScript, C/C++, HTML, CSS
          Backend & Systems: Node.js, Express, Next.js, PostgreSQL, Redis, Docker, WebSockets
          Frontend: React (Vite), Typescript, Next.js, Tailwind CSS
          Frameworks: React, Node.js, Express
          Tools: Git, GitHub, Sanity.io, Vercel VS Code, Postman, n8n, Linux(arch)`;
      } else if (trimmedInput === "help") {
        response = "Available commands: ls, clear, help, cat, fastfetch";
      } else {
        response = `command not found: ${trimmedInput}`;
      }

      // Update the history with the command AND the response.
      setHistory([...history, { command: input, output: response }]);
      setInput(""); // Clear the input line.
    }
  };

  return (
    <div
      className="h-screen w-full bg-black text-cyan-400 font-mono p-4 overflow-hidden flex flex-col"
      onClick={() => inputRef.current?.focus()} // Focus if they click anywhere
    >
      {/* History Area */}
      <div className="flex-1 overflow-y-auto mb-4 scrollbar-hide">
        {history.map((entry, i) => (
          <div key={i} className="mb-2">
            {entry.command && (
              <div className="flex">
                <span className="text-cyan-400 mr-2">[guest@arch ~]$</span>
                <span className="text-white">{entry.command}</span>
              </div>
            )}
            {entry.output && <div className="text-white-400 whitespace-pre-wrap">{entry.output}</div>}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="flex items-center">
        <span className="text-cyan-400 mr-2">[guest@arch ~]$</span>
        <input
          ref={inputRef}
          type="text"
          className="bg-transparent border-none outline-none text-white flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleCommand}
          autoFocus
        />
      </div>
    </div>
  );
};

export default App;

