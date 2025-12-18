import React, { ReactElement, ReactNode, useState } from 'react';
import { Accordion } from '@constellation/core';

interface AccordionItemProps {
  id: string;
  label: string;
  children: ReactNode;
  variation?: 'inpage1' | 'inpage2';
}

interface AccordionGroupProps {
  items: AccordionItemProps[];
  defaultOpenId?: string | null;
}

function AccordionGroup({
  items,
  defaultOpenId = null,
}: AccordionGroupProps): ReactElement {
  const [openAccordion, setOpenAccordion] = useState<string | null>(
    defaultOpenId,
  );

  const handleAccordionClick = (accordionId: string) => {
    setOpenAccordion((prev) => (prev === accordionId ? null : accordionId));
  };

  return (
    <>
      {items.map((item) => (
        <Accordion
          key={item.id}
          label={item.label}
          open={openAccordion === item.id}
          onClick={() => handleAccordionClick(item.id)}
          variation={item.variation || 'inpage1'}
        >
          {item.children}
        </Accordion>
      ))}
    </>
  );
}

export default AccordionGroup;
