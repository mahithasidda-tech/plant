import React, { useState, useEffect } from 'react';
import { Mic, MicOff, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const VoiceSearch = ({ onSearchResult, onClearResult }) => {
  const { t } = useLanguage();
  const [isListening, setIsListening] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    // Check SpeechRecognition browser availability
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US'; // Can be customized based on active language but fallback works well

      rec.onstart = () => {
        setIsListening(true);
        setErrorMessage('');
      };

      rec.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setErrorMessage(t('voiceSearchError'));
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        processSpeech(transcript);
      };

      setRecognition(rec);
    }
  }, [t]);

  const toggleListening = () => {
    if (!recognition) {
      alert('Speech Recognition is not supported in this browser. Try Google Chrome.');
      return;
    }

    if (isListening) {
      recognition.stop();
    } else {
      // Clear error and start
      setErrorMessage('');
      try {
        recognition.start();
      } catch (err) {
        console.error('Start error:', err);
      }
    }
  };

  const processSpeech = (text) => {
    const query = text.toLowerCase().trim();
    console.log('Voice Input Captured:', query);

    // Command shortcuts
    if (query === 'clear' || query === 'limpiar' || query === 'effacer') {
      if (onClearResult) onClearResult();
      return;
    }

    // Direct result reporting
    onSearchResult(query);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <button
        onClick={toggleListening}
        className={`btn-icon ${isListening ? 'voice-pulsing' : ''}`}
        style={{
          backgroundColor: isListening ? 'var(--accent)' : 'var(--bg-card)',
          color: isListening ? '#fff' : 'var(--primary)',
          position: 'relative'
        }}
        title="Search by Voice"
      >
        {isListening ? <Mic size={20} /> : <MicOff size={20} />}
      </button>
      
      {isListening && (
        <span style={{ fontSize: '0.75rem', color: 'var(--accent-dark)', fontWeight: '500' }}>
          {t('voiceSearchActive')}
        </span>
      )}
      
      {errorMessage && (
        <span style={{ fontSize: '0.75rem', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <AlertCircle size={12} /> {errorMessage}
        </span>
      )}
    </div>
  );
};

export default VoiceSearch;
