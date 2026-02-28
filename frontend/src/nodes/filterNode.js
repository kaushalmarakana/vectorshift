// filterNode.js – one input, two outputs (filtered / rejected)

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'x > 0');

  return (
    <BaseNode
      id={id}
      title="Filter"
      inputs={[{ id: 'data' }]}
      outputs={[{ id: 'filtered' }, { id: 'rejected' }]}
    >
      <label>
        Condition:
        <input
          type="text"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="e.g. x > 0"
        />
      </label>
    </BaseNode>
  );
};
