'use client';

import { Accordion } from '@/React-Bootstrap';

type AccordionItemPropType = {
  title: string;
  description: string | React.ReactNode;
  itemKey: string | number;
};

export default function AccordionItemElement({
  title,
  description,
  itemKey,
}: AccordionItemPropType) {
  return (
    <Accordion.Item eventKey={itemKey + ''}>
      <Accordion.Header>{title}</Accordion.Header>
      <Accordion.Body>{description}</Accordion.Body>
    </Accordion.Item>
  );
}
