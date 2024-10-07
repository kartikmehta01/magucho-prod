import React, { useEffect } from 'react';

interface IUseOutsideClickParams {
  ref: React.RefObject<HTMLDivElement>;
  callback(): void;
  excludeClassCheck?: string;
  excludedTagName?: string;
  excludeParentClassCheck?: string;
}

const useOutsideClick = ({
  ref,
  callback,
  excludeClassCheck,
  excludedTagName,
  excludeParentClassCheck,
}: IUseOutsideClickParams) => {
  useEffect(() => {
    const handleClickOutside = (evt: any) => {
      if (window.outerWidth <= evt.clientX + 10) return;
      if (ref?.current && !ref?.current.contains(evt.target)) {
        if (excludedTagName && evt.target.tagName === excludedTagName) return;
        if (excludeClassCheck && evt.target.className === excludeClassCheck)
          return;

        if (excludeParentClassCheck) {
          let currentNode = evt.target;
          while (currentNode) {
            if (
              currentNode.classList &&
              currentNode.classList.contains(excludeParentClassCheck)
            )
              return;
            currentNode = currentNode.parentElement;
          }
        }

        callback();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    excludeClassCheck,
    callback,
    ref,
    excludedTagName,
    excludeParentClassCheck,
  ]);
};

export default useOutsideClick;
