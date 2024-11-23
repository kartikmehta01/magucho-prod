export async function validateInviteCode(codeString: string) {
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/campaigns/validate-code/${codeString}`
    );
    const result = await response.json();

    if (result.data?.status === "valid") {
        return true;
    } else {
        return false;
    }
}


export async function validatePincode(pincode: string, campaignCode: string) {
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/product-experiences/check-pincode?pincode=${pincode}&campaignCode=${campaignCode}`
    );
    const result = await response.json();

    if (result.statusCode === 200 && result.data.isAvailable) {
        // Proceed with booking logic here
        return {
            success: true,
            message: result.data.message,
        };
    } else {
        return {
            success: false,
            message: "This pincode is not serviceable",
        };
    }
}

export async function addToWaitlist(name: string, email: string, phone: string, pincode: string, alternatePhone?: string) {
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/product-experiences/add-to-waitlist`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                email,
                phone,
                pincode,
                alternatePhone,
            }),
        }
    );

    if (!response.ok) {
        return {
            success: false,
            message: "Failed to add to waitlist",
        };
    }
    return {
        success: true,
        message: "Added to waitlist",
    };
}

export async function completeBooking(payload: any): Promise<{ success: boolean, message: string, bookingNumber: string | undefined }> {
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/order/product-experience-booking`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    );

    if (!response.ok) {
        console.log("response", response);
        if (response.status === 404 || response.status === 400) {
            const data = await response.json();
            if (data.message.includes("slot")) {
                return {
                    success: false,
                    message: data.message,
                    bookingNumber: undefined,
                };
            } else {
                return {
                    success: false,
                    message: data.message,
                    bookingNumber: undefined,
                };
            }
            // if (data.message.includes("slot")) {
            //     setErrorMessage(data.message);
            // } else {
            //     alert("Invite code expired, please try again");
            //     setCampaignCode(null);
            //     router.push("/mahindra-wonder-on-wheels");
            //     setErrorMessage("Booking failed, please try again");
            // }
        } else {
            return {
                success: false,
                message: "Error occurred, please try again in sometime",
                bookingNumber: undefined,
            };
            // alert("Invite code expired, please try again");
            // setCampaignCode(null);
            // router.push("/mahindra-wonder-on-wheels");
            // setErrorMessage("Booking failed, please try again");
        }
        throw new Error("Booking failed");
    }
    else {
        const data = await response.json();
        console.log("Booking successful:", data);
        return {
            success: true,
            message: "",
            bookingNumber: data.data.bookingNumber,
        };
    }
}
export async function generateLinkForSecretary(payload: {
    campaignCode: string;
    secretaryDetails?: {
        name: string;
        phone: string;
    },
    userDetails: {
        name: string;
        phone: string;
        email: string;
    }
}): Promise<{ url: string, campaignCode: string }> {
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/order/product-experience-booking/generate-campaign-code`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    );
    const result = await response.json();
    return {
        url: result.data.url,
        campaignCode: result.data.campaignCode,
    };
}

export async function updateSecretaryDetailsForCampaignCode(payload: {
    campaignCode: string;
    secretaryDetails?: {
        name: string;
        phone: string;
    }
}): Promise<{ url: string, campaignCode: string }> {
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/order/product-experience-booking/update-secretary-details`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    );
    const result = await response.json();
    return {
        url: result.data.url,
        campaignCode: result.data.campaignCode,
    };
}
