import { ProgressBar } from '@/React-Bootstrap';
import { RatingResponse } from '../../types';

export default function AssetAttributesRating({
  attributesList,
}: {
  attributesList?: RatingResponse[];
}) {
  return (
    <div className="progress-container">
      {attributesList?.map((item) => {
        return (
          <div className="progress-box" key={item.label}>
            <div className="progress-title" key={item.label}>
              {item?.label}
            </div>
            <div className="bar">
              <ProgressBar
                variant="dark"
                now={Number(
                  (
                    Number(item.count ? item?.sum / item?.count : 0) * 20
                  ).toFixed(1),
                )}
              />
              <div className="progress-label" key={item.label}>
                {item?.count
                  ? parseFloat(`${item?.sum / item?.count}`).toFixed(1)
                  : '-'}
                {`(${item.count ?? 0})`}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
