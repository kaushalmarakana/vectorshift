// mergeNode.js – two inputs, one output

import { BaseNode } from './BaseNode';

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Merge"
      inputs={[{ id: 'stream1' }, { id: 'stream2' }]}
      outputs={[{ id: 'merged' }]}
    >
      <span>Combine two streams.</span>
    </BaseNode>
  );
};
