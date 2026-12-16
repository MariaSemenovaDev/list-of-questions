import styles from './Button.module.css'

type ButtonProps = {
    children: React.ReactNode,
    variant?: 'primary' | 'text',
    onClick?: () => void,
    disabled?: boolean,
    className?: string,
}

export const Button = ({
                           children,
                           variant = 'primary',
                           onClick,
                           disabled = false,
                           className = ''
                       }: ButtonProps) => {
    return (
        <button
            type="button"
            className={`${styles.button} ${styles[variant]} ${className}`}
            onClick={onClick}
            disabled={disabled}>
            {children}
        </button>
    );
};