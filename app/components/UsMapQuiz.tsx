"use client";

import { useState } from "react";
import UsMap from "./UsMap";
import {
  NORMALIZED_STATE_NAMES,
  TOTAL_STATE_COUNT,
  normalizeStateName,
} from "../lib/states";
import styles from "./UsMapQuiz.module.css";

export default function UsMapQuiz() {
  const [guessedNames, setGuessedNames] = useState<Set<string>>(new Set());
  const [inputValue, setInputValue] = useState("");

  const isComplete = guessedNames.size === TOTAL_STATE_COUNT;

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setInputValue(value);

    const normalized = normalizeStateName(value);
    if (!normalized) {
      return;
    }

    if (!NORMALIZED_STATE_NAMES.has(normalized)) {
      return;
    }

    if (guessedNames.has(normalized)) {
      setInputValue("");
      return;
    }

    setGuessedNames((previous) => {
      const next = new Set(previous);
      next.add(normalized);
      return next;
    });
    setInputValue("");
  }

  function handleReset() {
    setGuessedNames(new Set());
    setInputValue("");
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>U.S. States Map Quiz</h1>

      <div className={styles.inputRow}>
        <label htmlFor="state-input" className={styles.label}>
          Type a state name:
        </label>
        <input
          id="state-input"
          type="text"
          className={styles.input}
          value={inputValue}
          onChange={handleInputChange}
          placeholder="e.g. California"
          autoComplete="off"
          autoFocus
          disabled={isComplete}
        />
        <span className={styles.progress}>
          {guessedNames.size} / {TOTAL_STATE_COUNT} states found
        </span>
        <button type="button" className={styles.resetButton} onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className={styles.mapWrapper}>
        <UsMap guessedNames={guessedNames} normalize={normalizeStateName} />
      </div>

      {isComplete ? (
        <div className={styles.congrats} role="alert">
          <p>🎉 Congratulations! You correctly named all 50 states! 🎉</p>
          <button type="button" className={styles.resetButton} onClick={handleReset}>
            Play Again
          </button>
        </div>
      ) : null}
    </div>
  );
}
