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