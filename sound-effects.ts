export const playCorrectSound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const now = audioContext.currentTime;

    // Correct sound: ascending arpeggio (C, E, G notes)
    const notes = [
      { freq: 261.63, start: now, duration: 0.15 },      // C
      { freq: 329.63, start: now + 0.15, duration: 0.15 }, // E
      { freq: 392.0, start: now + 0.3, duration: 0.3 },   // G
    ];

    notes.forEach(note => {
      const osc = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      osc.type = 'sine';
      osc.frequency.value = note.freq;
      gainNode.gain.setValueAtTime(0.3, note.start);
      gainNode.gain.exponentialRampToValueAtTime(0.01, note.start + note.duration);

      osc.connect(gainNode);
      gainNode.connect(audioContext.destination);

      osc.start(note.start);
      osc.stop(note.start + note.duration);
    });
  } catch (e) {
    console.log('[v0] Audio context not available');
  }
};

export const playIncorrectSound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const now = audioContext.currentTime;

    // Incorrect sound: descending buzz (low-frequency noise-like)
    const osc = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.linearRampToValueAtTime(150, now + 0.3);

    gainNode.gain.setValueAtTime(0.2, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc.connect(gainNode);
    gainNode.connect(audioContext.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {
    console.log('[v0] Audio context not available');
  }
};

export const playKahoozSound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const now = audioContext.currentTime;

    // Kahoot celebration: upward sweep with harmonic overtones
    const notes = [
      { freq: 523.25, duration: 0.1 },   // C5
      { freq: 659.25, duration: 0.1 },   // E5
      { freq: 783.99, duration: 0.2 },   // G5
      { freq: 1046.5, duration: 0.3 },   // C6
    ];

    let currentTime = now;

    notes.forEach((note, index) => {
      const osc = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      osc.type = 'sine';
      osc.frequency.value = note.freq;

      gainNode.gain.setValueAtTime(0.4, currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration);

      osc.connect(gainNode);
      gainNode.connect(audioContext.destination);

      osc.start(currentTime);
      osc.stop(currentTime + note.duration);

      currentTime += note.duration - 0.05; // Overlap for smoother transition
    });
  } catch (e) {
    console.log('[v0] Audio context not available for Kahoot sound');
  }
};
