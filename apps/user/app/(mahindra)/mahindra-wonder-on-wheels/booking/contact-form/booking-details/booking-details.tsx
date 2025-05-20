"use client";
import React, { useEffect, useState } from "react";
import styles from "./BookingDetails.module.scss";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import router, { useRouter } from "next/navigation";
import be05 from "../../../../../../assets/bottomImage1.png";
import xuve9 from "../../../../../../assets/bottomImage2.png";
import { useSearchParams } from "next/navigation";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import CancelBookingModal from "../Modal/cancelBooking";
import RenderSlots from "./render-slots";
import { useAppContext } from "provider/StoreProvider";
// import CancelBookingModal from "../Modal/cancelBooking";

const BookingDetails = ({
  modifyBooking,
  setModifyBooking,
  bookingData,
  setBookingData,
}: {
  modifyBooking: boolean;
  setModifyBooking: (value: boolean) => void;
  bookingData: any;
  setBookingData: (value: any) => void;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const bookingNo = searchParams?.get("bookingNo") || '';
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { setCampaignCode } = useAppContext();

  useEffect(() => {
    const fetchBookingData = async () => {
      if (bookingNo) {
        setIsLoading(true);
        try {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/order/product-experience-booking/${bookingNo}`
          );

          if (!response.ok) {
            throw new Error("Failed to fetch booking data");
          }

          const data = await response.json();

          const vehicleData = data.data.products.map((product: any) => {
            return {
              id: product.productId,
              name: product.productName,
              count: product.quantity,
            };
          });
          localStorage.setItem("vehiclesData", JSON.stringify(vehicleData));
          const locationData = {
            pincode: data.data.pincode,
          };
          setCampaignCode(data.data.campaignCode);
          setBookingData(data.data);
        } catch (error) {
          // Handle error
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchBookingData();
  }, [bookingNo]);

  return (
    <>
      <div className={styles.mainDiv}>
        {isLoading ? (
          <div className={styles.loader}>
            <AiOutlineLoading3Quarters className={styles.spinner} />
          </div>
        ) : (
          <div
            style={{ maxWidth: "1200px", width: "100%" }}
            className={styles.container}
          >
            {/* the title and the go back home button */}
            <div className={styles.titleAndGoBackButton}>
              <h1 className={styles.title}>Reservation Details</h1>
              <div
                className={styles.goBackButton}
                onClick={() => router.push("/mahindra-wonder-on-wheels")}
              >
                <h1>
                  BACK TO HOME <IoIosArrowForward />
                </h1>
              </div>
            </div>

            {/* here comes the display data */}
            <div className={styles.displayDataBox}>
              <h1
                className={styles.bookingConfirmed}
                style={{
                  color: (bookingData?.status === "CONFIRMED" || bookingData?.status === "COMPLETED") ? "" : "#DA726E",
                }}
              >
                {bookingData?.status === "CONFIRMED"
                  ? "Booking Confirmed"
                  : bookingData?.status === "COMPLETED"
                    ? "Booking Completed"
                    : "Cancelled"}
              </h1>
              <h1
                className={styles.bookingConfirmedText}
                style={{
                  color: (bookingData?.status === "CONFIRMED" || bookingData?.status === "COMPLETED") ? "" : "#DA726E",
                }}
              >
                {bookingData?.status === "CONFIRMED"
                  ? "Your Wonder on Wheels Experience has been booked successfully!"
                  : bookingData?.status === "COMPLETED"
                    ? "Your Wonder on Wheels Experience has been completed successfully!"
                    : "Your Wonder on Wheels Experience has been cancelled."}
              </h1>
              <>
                {bookingData?.status === "CONFIRMED" ? (
                  <p className={styles.contactDetails}>
                    Our expert drive manager will be in touch to coordinate your
                    drive.
                  </p>
                ) : (
                  <p className={styles.contactDetails}></p>
                )}
                <div className={styles.bookingDetails}>
                  <p className={styles.bookingDetailsTitle}>Booking ID</p>
                  <h1>{bookingNo}</h1>
                </div>
                {bookingData?.products && (
                  <div className={styles.vehiclesContainer}>
                    {bookingData?.products.map(
                      (product: any, index: number) => (
                        <div className={styles.vehicle} key={index}>
                          <img
                            src={product.productImage}
                            alt={product.productName}
                            className={styles.vehicleImage}
                          />
                          <div className={styles.vehicleDetailsContainer}>
                            <div className={styles.vehicleDetails}>
                              <p className={styles.label}>Vehicle</p>
                              <p className={styles.vehicleModel}>
                                {product.productName}
                              </p>
                            </div>
                            <div className={styles.deliveryDate}>
                              <div className={styles.pickupDate}>
                                <p className={styles.label}>Pickup Date</p>
                                <p className={styles.deliveryLocationText}>
                                  {product?.deliveryDate}
                                </p>
                              </div>
                              <div className={styles.deliveryTime}>
                                <p className={styles.label}>Pickup Time</p>
                                <p className={styles.deliveryLocationText}>
                                  {product?.deliveryTime}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )}
                <div className={styles.deliveryDetails}>
                  <div className={styles.deliveryLocation}>
                    <p className={styles.label}>Pickup Location</p>
                    <p className={styles.deliveryLocationText}>
                      {bookingData?.deliveryAddress}
                    </p>
                  </div>
                </div>
              </>
              {bookingData?.status === "CONFIRMED" && (
                <div className={styles.buttonContainer}>
                  <div
                    className={styles.button1}
                    style={{
                      backgroundColor: "rgba(0, 0, 0, 0.3)",
                      border: "0.3px solid rgba(255, 255, 255, 0.3)",
                    }}
                    onClick={() => setIsModalOpen(true)}
                  >
                    Cancel <IoIosArrowForward />{" "}
                  </div>
                  <div
                    className={styles.button1}
                    style={{ backgroundColor: "red" }}
                    onClick={() => {
                      setModifyBooking(true);
                    }}
                  >
                    Modify <IoIosArrowForward />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        {isModalOpen && (
          <CancelBookingModal
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            bookingNumber={bookingNo || ""}
          />
        )}
      </div>
    </>
  );
};

export default BookingDetails;
