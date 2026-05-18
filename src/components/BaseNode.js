import { Handle, Position } from 'reactflow';

const BaseNode = ({ title, inputs = [], outputs = [], children }) => {
  return (
    <div
      style={{
        border: '1px solid black',
        borderRadius: 8,
        padding: 10,
        minWidth: 200,
        background: 'white',
        position: 'relative',
      }}
    >
      {/* Title */}
      <div style={{ marginBottom: 8 }}>
        <strong>{title}</strong>
      </div>

      {/* Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {children}
      </div>

      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
        key={input}
        type="target"
        position={Position.Left}
        id={input}
      />
      ))}

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
        key={output}
        type="source"
        position={Position.Right}
        id={output}
      />
      ))}
    </div>
  );
};

export default BaseNode;