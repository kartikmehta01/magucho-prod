const DashboardCard = ({
  label,
  value,
  symbol = '',
}: {
  label: string;
  value: number;
  symbol?: string;
}) => {
  const fomratValue = (value: number) => {
    const defaultLocale = 'en-GB';
    const formatted = value.toLocaleString(defaultLocale);
    return formatted;
  };
  return (
    <div className="payout-container mb-4">
      <div className="row">
        <div>
          <div className="card">
            <div className="card-title">{label ?? ''}</div>
            <div className="amount">
              {symbol} {fomratValue(Number(value))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
