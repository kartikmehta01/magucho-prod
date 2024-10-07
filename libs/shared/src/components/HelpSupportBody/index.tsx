import React from 'react';

type HelpSupportRightBarPropsType = {
  header: string;
  children: React.ReactNode;
};

export default function HelpSupportBody({
  header,
  children,
}: HelpSupportRightBarPropsType) {
  return (
    <div className="help-right">
      <div className="tab-content">
        <h3 className="tab-heading">{header}</h3>
        {children}
      </div>
    </div>
  );
}
