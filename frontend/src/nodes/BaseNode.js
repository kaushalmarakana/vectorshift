// BaseNode.js
// Shared abstraction for all pipeline nodes: container, title, handles, and content area.

import { Handle, Position } from 'reactflow';

const containerStyle = {
  width: 200,
  minHeight: 80,
  border: '1px solid black',
  position: 'relative',
};

/**
 * @param {object} props
 * @param {string} props.id - Node id from ReactFlow
 * @param {string} props.title - Title shown at the top
 * @param {Array<{ id: string, style?: object }>} [props.inputs] - Input handles (left side)
 * @param {Array<{ id: string, style?: object }>} [props.outputs] - Output handles (right side)
 * @param {React.ReactNode} [props.children] - Content rendered in the middle
 */
export const BaseNode = ({ id, title, inputs = [], outputs = [], children }) => {
  return (
    <div style={containerStyle}>
      {inputs.map((input, i) => {
        const style = input.style ?? (inputs.length > 1
          ? { top: `${((i + 1) / (inputs.length + 1)) * 100}%` }
          : undefined);
        return (
          <Handle
            key={input.id}
            type="target"
            position={Position.Left}
            id={`${id}-${input.id}`}
            style={style}
          />
        );
      })}
      {outputs.map((output, i) => {
        const style = output.style ?? (outputs.length > 1
          ? { top: `${((i + 1) / (outputs.length + 1)) * 100}%` }
          : undefined);
        return (
          <Handle
            key={output.id}
            type="source"
            position={Position.Right}
            id={`${id}-${output.id}`}
            style={style}
          />
        );
      })}
      <div>
        <span>{title}</span>
      </div>
      <div>
        {children}
      </div>
    </div>
  );
};
