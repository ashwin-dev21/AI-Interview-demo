import { InterviewProvider } from './context/InterviewContext';
import InterviewRoom from './components/InterviewRoom';
import './index.css';

function App() {
  return (
    <InterviewProvider>
      <div className="app-container">
        <header>
          <h1>🤖 AI Interview Prep</h1>
        </header>
        <main>
          <InterviewRoom />
        </main>
      </div>
    </InterviewProvider>
  );
}

export default App;