import BaseNode from '../components/BaseNode';

export const InputNode = ({ id }) => {
  return (
    <BaseNode
      title="Input"
      outputs={[`${id}-value`]}
    >
      <label>
        Name:
        <input type="text" defaultValue="input_1" />
      </label>

      <label>
        Type:
        <select>
          <option>Text</option>
        </select>
      </label>
    </BaseNode>
  );
};