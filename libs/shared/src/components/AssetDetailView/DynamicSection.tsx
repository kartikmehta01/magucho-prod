'use client';

import { Col, Collapse, Row } from '@/React-Bootstrap';
import { FileUpload, Location } from '@/types';

import CustomImage from '@/elements/ImageWithPlaceholder';
import LocationCard from '../LocationCard';
import { MENURIGHT } from '@/assets/images';
import { getFileExtensionIcon } from 'constants/static';
import { useState } from 'react';

export type documentType = {
  basePath: string;
  fileName: string;
  publicUrl: string;
  groupTag?: string | undefined;
  isPrimary?: boolean;
  id: string;
  docTitle?: string;
  trainingId?: string;
};

export type dynamicSectionProps = {
  title: string;
  html?: string;
  jsx?: React.ReactNode;
  isHtml?: boolean;
  top?: boolean;
  documents?: documentType[] | FileUpload[];
  location?: Location[];
  isDefaultOpen?: boolean;
};

export default function DynamicSection({
  title,
  html,
  jsx,
  top = false,
  isHtml = true,
  documents,
  location,
  isDefaultOpen = false,
}: dynamicSectionProps) {
  const [open, setOpen] = useState(isDefaultOpen);

  return (
    <div className={`content-box ${top ? 'pt-0' : ''}`}>
      <h5 className="box-title">
        {title}
        <span
          onClick={() => setOpen(!open)}
          aria-controls="example-collapse-text"
          aria-expanded={open}
          className="arrow-icon"
          title="Show/Hide"
        >
          <CustomImage
            className="fill-black"
            src={MENURIGHT}
            alt="Show more"
            width={18}
            height={18}
          />
        </span>
      </h5>
      <Collapse in={open}>
        <div>
          {isHtml ? (
            <div>
              {html && (
                <div
                  dangerouslySetInnerHTML={{
                    __html: html,
                  }}
                />
              )}
              <div className="download-outer">
                {documents &&
                  documents.map((item) => (
                    <div className="pdf-box" key={item.publicUrl}>
                      <a
                        href={item.publicUrl}
                        download={item.fileName}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <CustomImage
                          src={getFileExtensionIcon(item.fileName)}
                          alt="Close"
                          width={45}
                          height={45}
                          className="icon"
                        />
                        {item?.docTitle ? item.docTitle : item.fileName}
                      </a>
                    </div>
                  ))}
              </div>
              <Row>
                {location &&
                  location.map((item, index) => (
                    <Col
                      md={4}
                      key={String(item?.long) + index}
                      className="map-location-card"
                    >
                      <LocationCard
                        location={item}
                        isMap={false}
                        key={index}
                        isFullText
                      />
                    </Col>
                  ))}
              </Row>
            </div>
          ) : (
            jsx
          )}
        </div>
      </Collapse>
    </div>
  );
}
