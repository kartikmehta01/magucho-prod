'use client';

import {
  AdminAssetActions,
  ProductManagementAction,
} from '@/features/product/types';
import { AssestTypes, AssetDetails, StatusManagementAction } from '@/types';
import {
  AssetStatusLabels,
  getFileExtensionIcon,
  statusColors,
} from '@/constants';
import { Button, Col, Row } from '@/React-Bootstrap';
import { getImagesArray, returnMappedArrayTags } from 'lib/helper/functional';

import CustomImage from '@/elements/ImageWithPlaceholder';
import { IMAGESEARCH } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import InfoGallery from './InfoGallery';
import LoadingSpinner from '@/components/LoadingSpinner';
import LocationCard from '@/components/LocationCard';
import RefundPolicy from '@/features/Booking/components/RefundPolicy';
import { TableStatusText } from '@/components/Table/TableStatusText';

export default function AssetInfoOld({
  assetData,
  isModal = false,
  typeOfAsset,
}: {
  assetData?: AssetDetails;
  isModal?: boolean;
  typeOfAsset?: AssestTypes;
}) {
  const createTextOnlyMarkup = (htmlString?: string) => {
    const div = document.createElement('div');
    if (htmlString) div.innerHTML = htmlString;
    return div.textContent || div.innerText || '';
  };
  if (!assetData?.name) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  const statusColorsRender = (forBg: boolean) => {
    switch (assetData.status) {
      case ProductManagementAction.DRAFT:
        return forBg
          ? statusColors.DRAFT.backgroundColor
          : statusColors.DRAFT.color;
      case ProductManagementAction.PENDING:
        return forBg
          ? statusColors.PENDING.backgroundColor
          : statusColors.PENDING.color;
      case ProductManagementAction.PUBLISHED:
        return forBg
          ? statusColors.PUBLISHED.backgroundColor
          : statusColors.PUBLISHED.color;
      case ProductManagementAction.REVIEW_REQUESTED:
        return forBg
          ? statusColors.REVIEW_REQUESTED.backgroundColor
          : statusColors.REVIEW_REQUESTED.color;
      case AdminAssetActions.APPROVED:
        return forBg
          ? statusColors.approved.backgroundColor
          : statusColors.approved.color;
      default:
        return forBg
          ? statusColors.PENDING.backgroundColor
          : statusColors.PENDING.color;
    }
  };
  return (
    <div className="product-info form-card">
      <div className="product-top-container product-detail vendor-product-detail">
        <div className="image-container show-btn-container">
          {assetData?.images && (
            <InfoGallery
              primaryImageHeight={300}
              primaryImageWidth={450}
              isModal={isModal}
              Images={[...getImagesArray(assetData?.images)]}
            />
          )}
          {!isModal && (
            <a
              href={'#gallery-1'}
              data-fancybox="gallery"
              title="Show all Photos"
            >
              <Button variant="outline-light" className="btn-sm">
                <ImageWithPlaceholder
                  src={IMAGESEARCH}
                  alt="Search"
                  width={14}
                  height={14}
                  className="image-search"
                />
                Show all Photos
              </Button>
            </a>
          )}
        </div>
        <div className="content-box">
          <div className="header-with-btn">
            <h2 className="title">{assetData?.name}</h2>
            <TableStatusText
              backgroundColor={statusColorsRender(true)}
              color={statusColorsRender(false)}
              label={
                AssetStatusLabels[assetData.status as StatusManagementAction]
                  .label
              }
            />
          </div>
          <p>
            <span>Category</span> - {assetData?.categoryName}
          </p>
          <div className="text ms-0">
            <p>
              {assetData?.tags?.length > 0 && (
                <>
                  <span>Tags</span> -
                  {returnMappedArrayTags(assetData.tags)?.map((item) => (
                    <span className="user-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </>
              )}
            </p>
          </div>
          {assetData?.description && (
            <p>
              <span>Description</span> -{' '}
              {createTextOnlyMarkup(assetData.description)}
            </p>
          )}
        </div>
      </div>
      <div className="divider" />
      <div className="inner-title">
        {assetData?.bookingPrice ? 'Booking' : 'Rental'} Information
      </div>
      <Row>
        <Col md={4}>
          <p>
            <span>
              Base {assetData?.bookingPrice ? 'Booking' : 'Rental'} Price
            </span>
            - ₹
            {assetData?.bookingPrice
              ? assetData.bookingPrice
              : assetData?.basePrice}
          </p>
        </Col>
        {assetData?.basePrice && (
          <Col md={4}>
            <p>
              <span>Purchase Value</span> - ₹ {assetData?.actualPrice}
            </p>
          </Col>
        )}
        {/* <Col md={4}>
            <p>
              <span>Purchase Date </span> - 14/08/2022
            </p>
          </Col> */}
      </Row>

      {/* <div className="inner-title">Information for Insurance</div>
        <Row>
          <Col md={4}>
            <p>
              <span>Lorem Ipsum</span> - $400
            </p>
          </Col>
        </Row> */}
      {/* <div className="divider" /> */}
      {assetData?.infoSections?.length ? (
        <>
          <div className="divider" />
          <div className="inner-title">Additional Information</div>
        </>
      ) : null}
      {assetData?.infoSections?.map((item) => {
        return (
          <p className="mb-4" key={item?.id}>
            <span>{item?.title}</span> -{' '}
            {createTextOnlyMarkup(item?.description)}
          </p>
        );
      })}

      {assetData?.documents?.length ? (
        <>
          <div className="divider" />
          <div className="inner-title">Documents</div>
        </>
      ) : null}

      <div className="download-outer">
        {assetData?.documents &&
          assetData?.documents.map((item) => (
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
      {assetData?.locationList?.length ? (
        <>
          <div className="divider" />
          <div className="inner-title">Locations</div>
        </>
      ) : null}
      <Row>
        {assetData?.locationList &&
          assetData?.locationList?.map((item, index) => {
            return (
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
            );
          })}
      </Row>
      {assetData?.slug && typeOfAsset && (
        <>
          <div className="divider" />
          <div className="inner-title">Refund Ploicy</div>
          <Row>
            <Col md={12} className="refund-policy-card">
              <RefundPolicy
                slug={assetData.slug}
                typeOfAsset={typeOfAsset}
                isAlwaysShow={true}
              />
            </Col>
          </Row>
        </>
      )}
    </div>
  );
}
