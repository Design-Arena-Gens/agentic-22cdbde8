"use client";
import { useState } from 'react';

export default function CopyButton({ text }){
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(()=> setCopied(false), 1200);
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <button className="button secondary" onClick={onCopy}>{copied ? 'Copied' : 'Copy all'}</button>
  );
}
