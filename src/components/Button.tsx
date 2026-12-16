
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  color?: 'default' | 'custom';
}

export const Button: React.FC<ButtonProps> = (
  { children }
) => {
  return (
    <button>{children}</button>
  );
};