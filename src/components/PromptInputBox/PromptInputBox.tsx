import { useState } from 'react'
import './PromptInputBox.css'

export default function PromptInputBox({ onSubmit } : {onSubmit: (prompt: string) => void}) {
  const [value, setValue] = useState("")

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const prompt = value.trim();
      if (prompt) {
        onSubmit(prompt);
        setValue('');
      }
    }
  }
  return <input type="text" 
                name="promptMessage" 
                className="prompt-input" 
                placeholder="What the fuck do you want from me?"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}/>
}