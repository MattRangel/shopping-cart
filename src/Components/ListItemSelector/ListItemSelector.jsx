export default function ListItemSelector({
  label,
  placeholderOption,
  options,
  onChange,
}) {
  return (
    <label>
      {label}
      <select onChange={(e) => onChange(e.target.value)} defaultValue="">
        <option value="">{placeholderOption}</option>
        {options.map((name) => (
          <option value={name} key={name}>
            {titleCase(name)}
          </option>
        ))}
      </select>
    </label>
  );
}

function titleCase(string) {
  return string
    .split(" ")
    .map((word) => word.substring(0, 1).toUpperCase() + word.substring(1))
    .join(" ");
}
