// frontend/src/nodes/outputNode.js

import { BaseNode } from './BaseNode';

export const OutputNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Output"
      inputs={[{ id: `${id}-input` }]}
      outputs={[]}
    >
      <p>Final output</p>
    </BaseNode>
  );
};
