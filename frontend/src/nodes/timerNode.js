// timerNode.js – no inputs, one output (tick)

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TimerNode = ({ id, data }) => {
  const [intervalSec, setIntervalSec] = useState(data?.intervalSec ?? 1);

  return (
    <BaseNode id={id} title="Timer" outputs={[{ id: 'tick' }]}>
      <label>
        Interval (s):
        <input
          type="number"
          min={1}
          value={intervalSec}
          onChange={(e) => setIntervalSec(Number(e.target.value) || 1)}
        />
      </label>
    </BaseNode>
  );
};
