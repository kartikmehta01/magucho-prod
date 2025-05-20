import { useSearchParams } from 'next/navigation';
import { ProfilInfoTabs, tabsDetails } from '../types';
import ProfileHeader from './ProfileHeader';
import { useState, useRef, useEffect, useMemo } from 'react';

const ProfileParent = ({ tabs }: { tabs: tabsDetails[] }) => {
  const SearchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>(ProfilInfoTabs.PERSONAL);
  const componentRef = useRef<HTMLDivElement>(null);

  const scrollToComponent = () => {
    if (componentRef.current) {
      componentRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const handleMenuItem = (item: string) => {
    setActiveTab(item);
  };

  useEffect(() => {
    if (SearchParams?.get('activeTab')) {
      handleMenuItem(SearchParams?.get('activeTab') ?? ProfilInfoTabs.PERSONAL);
    }
  }, [SearchParams]);

  const activeTabData = useMemo(
    () => tabs?.find((tab) => tab?.id === activeTab),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeTab],
  );

  return (
    <>
      <div className="help-left">
        <ul>
          {tabs.map((item: tabsDetails) => (
            <li
              onClick={() => {
                handleMenuItem(item?.id);
                scrollToComponent();
              }}
              style={{ cursor: 'pointer' }}
              className="nav-item"
              key={item.id}
            >
              <p
                className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
              >
                {item.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="help-right">
        <div className="tab-content" ref={componentRef}>
          <ProfileHeader />
          <div>{activeTabData && activeTabData?.render()}</div>
        </div>
      </div>
    </>
  );
};

export default ProfileParent;
