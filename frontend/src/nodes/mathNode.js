// mathNode.js – two inputs, one output, operator selector

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const MathNode = ({ id }) => {
  const [operator, setOperator] = useState('+');

  return (
    <BaseNode
      id={id}
      title="Math"
      inputs={[{ id: 'a' }, { id: 'b' }]}
      outputs={[{ id: 'result' }]}
    >
      <label>
        Op:
        <select value={operator} onChange={(e) => setOperator(e.target.value)}>
          <option value="+">+</option>
          <option value="-">−</option>
          <option value="*">×</option>
          <option value="/">÷</option>
        </select>
      </label>
    </BaseNode>
  );
};
