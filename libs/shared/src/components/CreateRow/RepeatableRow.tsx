import { Row } from '@/React-Bootstrap';
import React from 'react';
import { Availability } from '@/features/AssetDetails/types';

const RepeatableRow = ({
  children,
  listOfRows,
}: {
  children: React.ReactElement;
  listOfRows?: Availability[] | undefined;
}) => {
  const outputRow = listOfRows ?? [];

  return [...Array(outputRow.length)].map((_, index) => (
    <Row key={index}>
      {React.cloneElement(children, {
        index,
        availableDates: outputRow[index],
      })}
    </Row>
  ));
};
export default RepeatableRow;
