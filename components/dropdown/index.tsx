
type DropdownProps = {
    label: string;
    value: string;
    changeHandler: (value: string) => void;
    options: string[];
}
export default function Dropdown(props: DropdownProps) {
    const { label, value, changeHandler, options } = props;
    return (
        <div>
            <label>{label}</label>
            <select value={value} onChange={(e) => changeHandler(e.target.value)}>
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}