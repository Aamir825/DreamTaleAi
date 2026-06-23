import * as Speech from "expo-speech";

import { SPEECH_LOCALES } from "@/constants";
import { Language } from "@/types";

export interface SpeakHandlers {
  onStart?: () => void;
  onDone?: () => void;
  onError?: (error: Error) => void;
}

/**
 * Thin wrapper around expo-speech that selects the correct locale for the
 * story language and exposes simple play/stop controls.
 */
export const speech = {
  speak(text: string, language: Language, handlers: SpeakHandlers = {}): void {
    Speech.stop();
    Speech.speak(text, {
      language: SPEECH_LOCALES[language],
      pitch: 1.0,
      rate: 0.92,
      onStart: handlers.onStart,
      onDone: handlers.onDone,
      onStopped: handlers.onDone,
      onError: (e) =>
        handlers.onError?.(e instanceof Error ? e : new Error(String(e))),
    });
  },

  stop(): void {
    Speech.stop();
  },

  async isSpeaking(): Promise<boolean> {
    return Speech.isSpeakingAsync();
  },
};
