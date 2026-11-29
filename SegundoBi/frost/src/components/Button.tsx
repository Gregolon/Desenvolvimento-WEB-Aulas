import "../styles/button.css";

interface IButtonProps {
    text: string;
    secondary?: boolean;
    type?: "button" | "submit";
    disabled?: boolean;
}

export default function Button({ text, secondary = false, type = "button", disabled = false }: IButtonProps) {
    return (
        <button type={type} disabled={disabled} className={secondary ? "btn-secondary" : "btn-primary"}>
            {text}
        </button>
    )
}
