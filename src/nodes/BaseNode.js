import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, title, inputs = [], outputs = [], children }) => {
  return (
    <div style={{ width: 220, padding: 10, border: '1px solid #333', borderRadius: 6, backgroundColor: '#fff' }}>
      {inputs.map((input, idx) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{ top: `${(idx + 1) * 30}px` }}
        />
      ))}

      <div><strong>{title}</strong></div>
      <div style={{ marginTop: 10 }}>{children}</div>

      {outputs.map((output, idx) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{ top: `${(idx + 1) * 30}px` }}
        />
      ))}
    </div>
  );
};
