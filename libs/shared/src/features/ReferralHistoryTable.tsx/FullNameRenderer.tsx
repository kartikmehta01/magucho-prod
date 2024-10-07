import { useState } from 'react';
const FullNameRenderer = ({
  hoverTitle,
  text,
}: {
  hoverTitle: string;
  text: string;
}) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  return (
    <div>
      {text && (
        <div
          className="hover-container"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {text}
          {isHovered && <div className="hover-div">{hoverTitle}</div>}
        </div>
      )}
    </div>
  );
};

export default FullNameRenderer;
