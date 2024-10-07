// import { Dispatch, SetStateAction } from 'react';

import { ADD, DELETE } from '@/assets/images';

import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';

export default function Manipulation({
  index,
  handleAddSection,
  handleRemove,
  wantDelete,
  wantAdd = true,
}: {
  index: number;
  handleAddSection(index: number): void;
  handleRemove(index: number): void;
  wantDelete: boolean;
  wantAdd?: boolean;
}) {
  return (
    <div className="row-copy-container">
      {wantAdd && (
        <ImageWithPlaceholder
          src={ADD}
          alt="Add"
          width={24}
          height={24}
          className="action-btn"
          onClick={() => {
            handleAddSection(index);
          }}
        />
      )}
      {/* <ImageWithPlaceholder
        src={COPY}
        alt="Copy"
        width={24}
        height={24}
        className="action-btn"
      /> */}
      {wantDelete && (
        <ImageWithPlaceholder
          src={DELETE}
          alt="Delete"
          width={24}
          height={24}
          className="action-btn"
          onClick={() => {
            handleRemove(index);
          }}
        />
      )}
    </div>
  );
}
