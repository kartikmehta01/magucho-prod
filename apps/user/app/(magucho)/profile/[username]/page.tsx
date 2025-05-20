'use client';

import 'assets/style/styles';

import {
  CARDWITHDOLLAR,
  DUMMYUSER,
  FACEBOOK_COLOR,
  INSTAGRAM_COLOR,
  LEVELUP,
  LINKDIN_COLOR,
  PLAN,
  STARCARD,
  STARRATING,
  TRAININGICON,
  TWITTER_COLOR,
  USERGROUP,
  USERWITHHEART,
} from '@/assets/images';
import { Col, ProgressBar, Row } from '@/React-Bootstrap';
import { useEffect, useState } from 'react';
import {
  useGetProfileAttributesMutation,
  useGetProfileInfoMutation,
} from '@/service/userApi';

import CustomImage from 'elements/ImageWithPlaceholder';
import Link from 'next/link';
import { PersonalRatings } from '@/features/rating/types';
import { UserProfileInfo } from '@/types';
import { useParams } from 'next/navigation';

export default function AboutUs() {
  const params = useParams();
  const [getProfileInfo, response] = useGetProfileInfoMutation();
  const [getProfileInfoAttributes, responseAttributes] =
    useGetProfileAttributesMutation();
  const [profileInfo, setProfileInfo] = useState<UserProfileInfo>();
  const [profileAttributes, setProfileAtributes] =
    useState<PersonalRatings[]>();

  useEffect(() => {
    const username = params?.username;
    if (typeof username === 'string') {
      getProfileInfo(username);
      getProfileInfoAttributes(username);
    }
  }, [params?.username]);

  useEffect(() => {
    if (response.isSuccess) {
      setProfileInfo(response.data.data);
    }
  }, [response]);
  useEffect(() => {
    if (responseAttributes.isSuccess) {
      setProfileAtributes(responseAttributes?.data?.data[0]?.ratings);
    }
  }, [responseAttributes]);

  return (
    <div className="main-container bg-help">
      <section className="profile-section">
        <div className="container">
          <h2 className="page-title">Profile</h2>
          <Row>
            <Col md={12}>
              <div className="outer-section">
                <Row>
                  <Col md={6}>
                    <div className="user-left">
                      <div className="profile-image">
                        <CustomImage
                          src={DUMMYUSER}
                          alt="User"
                          width={85}
                          height={85}
                          className="user-image"
                        />
                      </div>
                      <div className="content">
                        <div className="title">{profileInfo?.fullName}</div>
                        <div className="email">{profileInfo?.email}</div>
                        <div className="email">{profileInfo?.phoneNumber}</div>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="user-right">
                      <div className="social-container">
                        <div className="social-text">Social Media</div>
                        <div className="social-link">
                          <Link href={'#'} title="Go to Facebook">
                            <CustomImage
                              src={FACEBOOK_COLOR}
                              alt="Facebook"
                              width={35}
                              height={35}
                            />
                          </Link>
                          <Link href={'#'} title="Go to Instagram">
                            <CustomImage
                              src={INSTAGRAM_COLOR}
                              alt="Instagram"
                              width={35}
                              height={35}
                            />
                          </Link>
                          <Link href={'#'} title="Go to Twitter">
                            <CustomImage
                              src={TWITTER_COLOR}
                              alt="Twitter"
                              width={35}
                              height={35}
                            />
                          </Link>
                          <Link href={'#'} title="Go to Linkedin">
                            <CustomImage
                              src={LINKDIN_COLOR}
                              alt="Linkedin"
                              width={35}
                              height={35}
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
            <Col md={6}>
              <div className="outer-section">
                <div className="content-box">
                  <div className="user-rating">
                    <CustomImage
                      src={STARRATING}
                      alt="Rating"
                      width={24}
                      height={24}
                    />
                    {profileInfo?.avgRating} · Vendor rating
                  </div>
                  <div className="progress-container">
                    {profileAttributes?.map((item: PersonalRatings) => {
                      return (
                        <div key={item.value} className="progress-box">
                          <div className="progress-title">{item.label}</div>
                          <div className="bar">
                            <ProgressBar variant="dark" now={90} />
                            <div className="progress-label">{item.value}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className="outer-section pb-0">
                <Row>
                  <Col md={6}>
                    <div className="chip-card">
                      <div className="card-image">
                        <CustomImage
                          src={USERWITHHEART}
                          alt="Card-icon"
                          width={24}
                          height={24}
                        />
                      </div>
                      <div className="content">
                        <div className="card-amount">10</div>
                        <div className="card-title">
                          Trust Circles Completed
                        </div>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="chip-card">
                      <div className="card-image">
                        <CustomImage
                          src={STARCARD}
                          alt="Card-icon"
                          width={24}
                          height={24}
                        />
                      </div>
                      <div className="content">
                        <div className="card-amount">5</div>
                        <div className="card-title">Endorsement Counts</div>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="chip-card">
                      <div className="card-image">
                        <CustomImage
                          src={PLAN}
                          alt="Card-icon"
                          width={24}
                          height={24}
                        />
                      </div>
                      <div className="content">
                        <div className="card-amount">500</div>
                        <div className="card-title">
                          Total Number of active plan
                        </div>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="chip-card">
                      <div className="card-image">
                        <CustomImage
                          src={LEVELUP}
                          alt="Card-icon"
                          width={24}
                          height={24}
                        />
                      </div>
                      <div className="content">
                        <div className="card-amount">500</div>
                        <div className="card-title">Total member</div>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="chip-card">
                      <div className="card-image">
                        <CustomImage
                          src={USERGROUP}
                          alt="Card-icon"
                          width={24}
                          height={24}
                        />
                      </div>
                      <div className="content">
                        <div className="card-amount">500</div>
                        <div className="card-title">Total User</div>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="chip-card">
                      <div className="card-image">
                        <CustomImage
                          src={CARDWITHDOLLAR}
                          alt="Card-icon"
                          width={24}
                          height={24}
                        />
                      </div>
                      <div className="content">
                        <div className="card-amount">500</div>
                        <div className="card-title">Total Amount</div>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
            <Col md={6}>
              <div className="outer-section pb-1">
                <div className="training-table-container">
                  <div className="text-with-image">
                    <CustomImage
                      noPlaceholder={true}
                      src={TRAININGICON}
                      alt="Training"
                      width={32}
                      height={32}
                    />
                    Trainings Completed
                  </div>
                  {profileInfo?.trainingsCompleted ? (
                    <div className="table-container training-table">
                      <div className="table-head">
                        <div className="table-row">
                          <div className="th">S.No</div>
                          <div className="th">Name</div>
                          <div className="th">Completed On</div>
                        </div>
                      </div>
                      <div className="table-body">
                        {/* {profileInfo?.trainingsCompleted.map(
                          (item: TrainingCompleted, index: number) => {
                            return (
                              <div key={item.slug} className="table-row">
                                <div className="td">{index + 1}</div>
                                <div className="td">{item.name}</div>
                                <div className="td">12-10-2020</div>
                              </div>
                            );
                          },
                        )} */}
                      </div>
                    </div>
                  ) : (
                    <div>No Data Found</div>
                  )}
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </section>
    </div>
  );
}
