'use client';

import { Nav, Tab } from '@/React-Bootstrap';
import { useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import Link from 'next/link';

export interface Tabs {
  id: string;
  label: string;
  render(): React.ReactNode;
  isVisible?: boolean;
}

interface TabberWithTitlesProps {
  title?: string;
  infoText?: string;
  header?: React.ReactNode;
  id: string;
  defaultActiveKey: string;
  baseLink: string;
  tabs: Tabs[];
  HeaderButton?: () => React.ReactNode;
  extraBodyElement?: () => React.ReactNode;
}

export default function TabberWithTitles({
  title,
  id,
  defaultActiveKey,
  baseLink,
  tabs,
  header,
  infoText,
}: TabberWithTitlesProps) {
  const router = useRouter();
  const SearchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState<string>(defaultActiveKey);

  const handleTabChange = useCallback((eventKey: string | null) => {
    if (eventKey !== null) {
      setActiveTab(eventKey);
      router.push(`${baseLink}?activeTab=${eventKey}`);
    }
  }, [baseLink, router]);

  useEffect(() => {
    const activeTabParam = SearchParams?.get('activeTab');
    if (activeTabParam) {
      handleTabChange(activeTabParam);
    }
  }, [SearchParams?.get('activeTab'), handleTabChange]);

  return (
    <>
      {header && header}
      {title && (
        <div className="header-container">
          <h1 className="page-header">{title}</h1>
        </div>
      )}
      <Tab.Container
        id={id}
        defaultActiveKey={defaultActiveKey}
        activeKey={activeTab}
        onSelect={handleTabChange}
      >
        {tabs.length > 1 && (
          <div className="header-with-btn">
            <Nav variant="tabs">
              {tabs.map(
                (item) =>
                  (item.isVisible === undefined || item.isVisible) && (
                    <Nav.Item key={item.id}>
                      <Link
                        className={`nav-link ${
                          activeTab === item.id ? 'active' : ''
                        }`}
                        href={`${baseLink}?activeTab=${item.id}`}
                      >
                        {item.label}
                      </Link>
                    </Nav.Item>
                  ),
              )}
            </Nav>
          </div>
        )}
        <Tab.Content>
          {infoText && (
            <p className="text-danger request-info-text">{infoText}</p>
          )}
          {tabs.map((item) => (
            <Tab.Pane eventKey={item.id} key={item.id}>
              {activeTab === item.id && item.render()}
            </Tab.Pane>
          ))}
        </Tab.Content>
      </Tab.Container>
    </>
  );
}
