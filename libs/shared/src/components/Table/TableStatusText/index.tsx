interface Props {
  readonly label: string | undefined;
  readonly color: string | undefined;
  readonly backgroundColor?: string;
}

export const TableStatusText: React.FC<Props> = ({
  label,
  color,
  backgroundColor,
}: Props): React.ReactElement => {
  return (
    <span
      className="badge"
      style={{
        backgroundColor,
        color: color,
      }}
    >
      {label}
    </span>
  );
};
