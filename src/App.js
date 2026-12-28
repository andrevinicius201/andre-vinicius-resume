import Menu from "./components/Menu";
import About from "./components/About";
import WorkingHistory from "./components/WorkingHistory";
import Certifications from "./components/Certifications";
import Skills from "./components/Skills";

function App() {
  return (
    <>
      <Menu />
      <main>
        <About />
        <WorkingHistory />
        <Skills />
        <Certifications />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-muted">
          André Vinícius · Back-end software engineer
        </div>
      </footer>
    </>
  );
}

export default App;
