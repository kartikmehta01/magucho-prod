import {
  CALANDERTODAY,
  ERROR,
  MORE,
  PRODUCTIMAGE,
  RUPEES,
} from '@/assets/images';

import { Dropdown } from '@/React-Bootstrap';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type assetProp = {
  id: string;
  name: string;
  category: string;
  status: string;
  date: string;
};

export default function AssetManageTableRow({ asset }: { asset: assetProp }) {
  const pathName = usePathname();
  return (
    <>
      <div className="table-row">
        <div className="td">{asset.id}</div>
        <div className="td">
          <Link href={`${pathName}/${asset.id}`}>
            <ImageWithPlaceholder
              src={PRODUCTIMAGE}
              alt="Product"
              width={75}
              height={47}
              className="product-image"
            />
          </Link>
        </div>
        <div className="td">{asset.name}</div>
        <div className="td">{asset.category}</div>
        <div className="td">
          <span className="badge badge-primary">{asset.status}</span>
        </div>
        <div className="td">{asset.date}</div>
        <div className="td">
          <Dropdown className="more-dropdown-form">
            <Dropdown.Toggle variant="link" id="dropdown-basic">
              <ImageWithPlaceholder
                src={MORE}
                alt="More"
                width={24}
                height={24}
              />
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item href="#/action-1">
                <div className="image-wrapper">
                  <ImageWithPlaceholder
                    src={CALANDERTODAY}
                    alt="Calender"
                    width={18}
                    height={18}
                  />
                </div>
                Update Schedule
              </Dropdown.Item>
              <Dropdown.Item href="#/action-1">
                <div className="image-wrapper">
                  <ImageWithPlaceholder
                    src={RUPEES}
                    alt="Rupees"
                    width={20}
                    height={20}
                  />
                </div>
                Update Pricing
              </Dropdown.Item>
              <Dropdown.Item href="#/action-1" className="text-danger">
                <div className="image-wrapper">
                  <ImageWithPlaceholder
                    src={ERROR}
                    alt="Error"
                    width={20}
                    height={20}
                  />
                </div>
                Disable Product
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>
    </>
  );
}
