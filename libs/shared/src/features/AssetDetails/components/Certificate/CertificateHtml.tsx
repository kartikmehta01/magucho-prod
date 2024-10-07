import 'assets/style/certificate.scss';

import { ActionType, ImageUpload } from '@/types';

import { ADD } from '@/assets/images';
import { AssestTypes } from 'types/asset';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { TAGCLOSE } from '@/assets/images';
import { memo } from 'react';

const CertificateHtml = memo(
  ({
    companyName,
    assetName,
    assetType,
    handleDelete,
    handleAdd,
    listOfLogos,
    previousPreview,
  }: {
    companyName: string;
    assetName?: string;
    assetId?: string;
    previousPreview?: string;
    assetType?: AssestTypes;
    listOfLogos?: ImageUpload[];
    handleDelete?: (val?: string) => void;
    handleAdd?: () => void;
  }) => {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '800px',
          height: '540px',
          backgroundColor: '#212121',
          padding: '30px',
          color: '#333',
          fontFamily: 'Open Sans, sans-serif',
          boxShadow: '0 0 5px rgba(0, 0, 0, 0.5)',
        }}
      >
        <div
          style={{
            width: 'calc(100% - 6px)',
            height: 'calc(100% - 6px)',
            position: 'absolute',
            left: '3px',
            top: '3px',
            border: '2px solid #fff',
          }}
        ></div>
        <div
          style={{
            width: 'calc(100% - 70px)',
            height: 'calc(100% - 70px)',
            position: 'absolute',
            left: '35px',
            top: '35px',
            border: '2px solid #fff',
          }}
        ></div>

        <div
          style={{
            width: 'calc(100% - 20px)',
            height: 'calc(100% - 20px)',
            margin: '10px 0 0 10px',
            padding: '0',
            border: '1px solid #e1e5f0',
            backgroundColor: 'rgb(255, 255, 255)',
            backgroundImage: 'none',
          }}
        >
          <div style={{ marginBottom: '10px' }}>
            <div
              style={{
                marginTop: '40px',
                textAlign: 'center',
                padding: '0 20px',
              }}
            >
              <h2
                style={{
                  fontSize: '34px',
                  fontFamily: 'Pinyon Script, cursive',
                }}
              >
                {companyName ?? 'Magucho'}
              </h2>
            </div>
          </div>

          <div style={{ padding: '20px' }}>
            <div>
              <div
                style={{
                  borderBottom: '1px solid #777',
                  padding: '5px',
                  textAlign: 'center',
                  width: '100%',
                }}
              >
                <span style={{ fontSize: '20px', fontWeight: 700 }}>
                  [Username]
                </span>
              </div>
              <div
                style={{
                  margin: '10px 0 25px',
                  textAlign: 'center',
                  width: '100%',
                }}
              >
                <div style={{ fontSize: '16px', fontWeight: 700 }}>
                  [remarks]
                </div>
              </div>
              <div
                style={{
                  margin: '10px 0 5px',
                  textAlign: 'center',
                  width: '100%',
                }}
              >
                <div
                  style={{
                    fontSize: '20px',
                    fontFamily: 'Pinyon Script, cursive',
                  }}
                >
                  while completing the {assetType} course entitled
                </div>
              </div>
              <div
                style={{
                  borderBottom: '1px solid #777',
                  padding: '5px',
                  marginBottom: '15px',
                  textAlign: 'center',
                  width: '100%',
                }}
              >
                <div
                  style={{
                    fontSize: '16px',
                    fontWeight: 700,
                    fontFamily: 'Open Sans, sans-serif',
                  }}
                >
                  {assetName}
                </div>
              </div>

              <div style={{ width: '100%', display: 'flex' }}>
                {listOfLogos?.map(
                  (item, index) =>
                    item.actionType !== ActionType.DELETE && (
                      <div
                        style={{ zIndex: 99 }}
                        key={item.id || `${index}-${Date.now()}`}
                      >
                        <img
                          src={
                            listOfLogos.length > 0 &&
                            index === listOfLogos.length - 1
                              ? previousPreview
                                ? previousPreview
                                : item.preview ?? item.publicUrl
                              : item.preview ?? item.publicUrl
                          }
                          alt={'logo'}
                          style={{
                            height: '70px',
                            width: '70px',
                            marginLeft: '20px',
                          }}
                        />

                        <button
                          onClick={() => handleDelete && handleDelete(item?.id)}
                          style={{
                            appearance: 'none',
                            cursor: 'pointer',
                            background: 'transparent',
                            border: '0',
                            height: '40px',
                            width: '40px',
                            borderRadius: '100%',
                          }}
                        >
                          <ImageWithPlaceholder
                            src={TAGCLOSE}
                            alt="Close"
                            width={6}
                            height={6}
                            style={{ cursor: 'pointer' }}
                          />
                        </button>
                      </div>
                    ),
                )}
                <div className="certficate-btn">
                  {listOfLogos && listOfLogos?.length < 5 && (
                    <button
                      onClick={handleAdd}
                      type="button"
                      style={{
                        appearance: 'none',
                        cursor: 'pointer',
                        background: 'transparent',
                        border: '0',
                        borderRadius: '100%',
                      }}
                    >
                      <ImageWithPlaceholder
                        src={ADD}
                        alt="Add"
                        width={24}
                        height={24}
                      />
                    </button>
                  )}
                </div>
              </div>

              <div
                style={{
                  width: '100%',
                  position: 'absolute',
                  bottom: '60px',
                  left: 0,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 700 }}>Magucho</div>
                <div
                  className="pm-credits-text"
                  style={{
                    fontSize: '12px',
                    fontFamily: 'Open Sans, sans-serif',
                  }}
                >
                  [Date Completed]
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

export default CertificateHtml;
