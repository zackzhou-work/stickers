import { useNote } from './hooks/useNotes';
import { NoteEditor } from './components/NoteEditor';
import './App.css';

function App() {
  const { note, updateNote } = useNote();

  return (
    <div className="app h-screen bg-white">
      <NoteEditor
        note={note}
        onUpdate={updateNote}
      />
    </div>
  );
}

export default App;
