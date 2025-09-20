import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);

  useEffect(() => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z_$0-9]*)\s*}}/g;
    const found = new Set();
    let match;
    while ((match = regex.exec(currText))) {
      found.add(match[1]);
    }
    setVariables(Array.from(found));
  }, [currText]);

  return (
    <div style={{ width: 220, border: '1px solid black', padding: 10 }}>
      {variables.map((v, i) => (
        <Handle
          key={v}
          type="target"
          position={Position.Left}
          id={`${id}-${v}`}
          style={{ top: `${(i + 1) * 30}px` }}
        />
      ))}

      <div><strong>Text</strong></div>
      <label>
        <textarea
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          style={{ width: '100%', height: `${Math.max(60, currText.length)}px` }}
        />
      </label>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ top: '50%' }}
      />
    </div>
  );
};
