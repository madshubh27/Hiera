import { useCallback, useEffect, useRef, useState } from 'react';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

/**
 * useSpeechRecognition
 * Encapsulates the Web Speech API with:
 * - continuous / interim result support
 * - silence-timeout auto-stop
 * - microphone permission tracking
 */
export function useSpeechRecognition({
  continuous = true,
  interimResults = true,
  language = 'en-US',
  clearTranscriptOnStart = false,
  silenceTimeoutMs = 1500,
} = {}) {
  const [transcript, setTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const [error, setError] = useState(null);
  const [microphoneAllowed, setMicrophoneAllowed] = useState(false);

  const recognitionRef = useRef(null);
  const silenceTimerRef = useRef(null);

  /* Check mic permission on mount */
  useEffect(() => {
    if (!SpeechRecognition) {
      setError('SpeechRecognition not supported in this browser.');
      return;
    }
    navigator.mediaDevices
      ?.getUserMedia({ audio: true })
      .then(() => setMicrophoneAllowed(true))
      .catch(() => setMicrophoneAllowed(false));
  }, []);

  const resetSilenceTimer = useCallback(() => {
    clearTimeout(silenceTimerRef.current);
    silenceTimerRef.current = window.setTimeout(() => {
      recognitionRef.current?.stop();
    }, silenceTimeoutMs);
  }, [silenceTimeoutMs]);

  const startListening = useCallback(async () => {
    if (!SpeechRecognition) return;
    setError(null);
    if (clearTranscriptOnStart) setTranscript('');

    const recognition = new SpeechRecognition();
    recognition.continuous = continuous;
    recognition.interimResults = interimResults;
    recognition.lang = language;
    recognitionRef.current = recognition;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => {
      setListening(false);
      clearTimeout(silenceTimerRef.current);
    };
    recognition.onerror = (e) => {
      setError(e.error);
      setListening(false);
    };
    recognition.onresult = (event) => {
      resetSilenceTimer();
      let full = '';
      for (let i = 0; i < event.results.length; i++) {
        full += event.results[i][0].transcript;
      }
      setTranscript(full);
    };

    try {
      recognition.start();
    } catch {
      setError('Could not start microphone.');
    }
  }, [continuous, interimResults, language, clearTranscriptOnStart, resetSilenceTimer]);

  const stopListening = useCallback(() => {
    clearTimeout(silenceTimerRef.current);
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  useEffect(() => () => {
    clearTimeout(silenceTimerRef.current);
    recognitionRef.current?.abort();
  }, []);

  return { transcript, listening, startListening, stopListening, error, microphoneAllowed };
}
