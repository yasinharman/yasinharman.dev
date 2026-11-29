import { useState, useEffect } from 'react';

export function useTypewriter(phrases, { typingSpeed = 50, deletingSpeed = 30, pauseDuration = 2000 } = {}) {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Dil değişince cümle listesi komple değişir; yarım kalmış metni sıfırla ki
  // eski dilin harfleri yeni cümlenin başına karışmasın. Effect yerine render
  // sırasında: effect'te yapılınca eski metinle bir kare fazladan çiziliyordu.
  // (https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes)
  const [prevPhrases, setPrevPhrases] = useState(phrases);
  if (phrases !== prevPhrases) {
    setPrevPhrases(phrases);
    setText('');
    setPhraseIndex(0);
    setIsDeleting(false);
  }

  useEffect(() => {
    let timer;
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      if (text === '') {
        // Sonraki cümleden önce kısa duraklama. Eskiden state anında
        // değiştiriliyor, timeout ise boş bir fonksiyon çalıştırıyordu; yani
        // duraklama hiç olmuyordu.
        timer = setTimeout(() => {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }, 400);
      } else {
        timer = setTimeout(() => {
          setText(currentPhrase.substring(0, text.length - 1));
        }, deletingSpeed);
      }
    } else {
      if (text === currentPhrase) {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      } else {
        timer = setTimeout(() => {
          setText(currentPhrase.substring(0, text.length + 1));
        }, typingSpeed);
      }
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration]);

  return text;
}