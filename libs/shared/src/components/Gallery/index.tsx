'use client';

import '@fancyapps/ui/dist/fancybox/fancybox.css';

import { useEffect, useRef } from 'react';

import { Fancybox as NativeFancybox } from '@fancyapps/ui';

function Gallery(props: any) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    const delegate = props.delegate || '[data-fancybox]';
    const options = props.options || {};

    NativeFancybox.bind(container, delegate, options);

    return () => {
      NativeFancybox.unbind(container);
      NativeFancybox.close();
    };
  });

  return <div ref={containerRef} className='main-gallery'>{props.children}</div>;
}

export default Gallery;
