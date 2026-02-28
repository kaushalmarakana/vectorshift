// noteNode.js – comment/note node (no handles)

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || 'Add a note...');

  return (
    <BaseNode id={id} title="Note">
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={2}
        style={{ width: '100%', resize: 'vertical' }}
        placeholder="Add a note..."
      />
    </BaseNode>
  );
};
