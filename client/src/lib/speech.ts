export function speak(text: string) {
  if (!('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported');
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'pt-BR';
  utterance.rate = 0.9;
  utterance.pitch = 1.0;

  const setVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const portugueseVoice = voices.find(voice => 
        voice.lang.startsWith('pt-BR') || voice.lang.startsWith('pt')
      );
      if (portugueseVoice) {
        utterance.voice = portugueseVoice;
      }
    }
    window.speechSynthesis.speak(utterance);
  };

  if (window.speechSynthesis.getVoices().length > 0) {
    setVoice();
  } else {
    window.speechSynthesis.addEventListener('voiceschanged', setVoice, { once: true });
    setTimeout(setVoice, 100);
  }
}
