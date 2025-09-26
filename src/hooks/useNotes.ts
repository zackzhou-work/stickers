import { useState, useEffect, useCallback } from 'react';
import { Note } from '../types/note';

const STORAGE_KEY = 'stickers-note';

export function useNote() {
  const [note, setNote] = useState<Note>({
    id: 'single-note',
    title: '我的便签',
    content: '',
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  // 从本地存储加载便签
  useEffect(() => {
    const savedNote = localStorage.getItem(STORAGE_KEY);
    if (savedNote) {
      try {
        const parsedNote: Note = JSON.parse(savedNote);
        setNote({
          ...parsedNote,
          createdAt: new Date(parsedNote.createdAt),
          updatedAt: new Date(parsedNote.updatedAt),
        });
      } catch (error) {
        console.error('Failed to load note:', error);
      }
    }
  }, []);

  // 保存便签到本地存储
  const saveNote = useCallback((noteToSave: Note) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(noteToSave));
  }, []);

  // 更新便签
  const updateNote = useCallback((updates: Partial<Note>) => {
    setNote(prev => {
      const updatedNote = { ...prev, ...updates, updatedAt: new Date() };
      saveNote(updatedNote);
      return updatedNote;
    });
  }, [saveNote]);

  return {
    note,
    updateNote,
  };
}