import { Note } from '../types/note';
import { TiptapEditor } from './TiptapEditor';

interface NoteEditorProps {
  note: Note;
  onUpdate: (updates: Partial<Note>) => void;
}

export function NoteEditor({ note, onUpdate }: NoteEditorProps) {
  const handleContentChange = (content: string) => {
    onUpdate({ content });
  };

  return (
    <div className="note-editor flex-1 flex flex-col bg-white min-h-screen">
      <div className="flex-1 p-6">
        <TiptapEditor
          content={note.content}
          onChange={handleContentChange}
          placeholder="开始写作..."
        />
      </div>
    </div>
  );
}