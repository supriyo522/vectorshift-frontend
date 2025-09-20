// frontend/src/nodes/llmNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data?.model || 'GPT-4');
  const [prompt, setPrompt] = useState(data?.prompt || 'Translate this: {{text}}');

  return (
    <BaseNode
      id={id}
      title="LLM"
      inputs={[{ id: `${id}-input` }]}
      outputs={[{ id: `${id}-response` }]}
    >
      <label>
        Model:
        <select value={model} onChange={(e) => setModel(e.target.value)}>
          <option value="GPT-3.5">GPT-3.5</option>
          <option value="GPT-4">GPT-4</option>
        </select>
      </label>
      <label>
        Prompt:
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{ width: '100%' }}
        />
      </label>
    </BaseNode>
  );
};
