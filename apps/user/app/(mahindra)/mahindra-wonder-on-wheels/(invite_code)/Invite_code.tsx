import { useEffect, useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import styles from "./invite_code.module.scss";
import logo from "../../../../assets/logo.png";
import { useSearchParams } from "next/dist/client/components/navigation";
import { useAppContext } from "provider/StoreProvider";
import CustomButton from "../Home/AnimatedButton/Button";

interface InviteCodeProps {
  onValidation: () => void;
}

export default function InviteCode({ onValidation }: InviteCodeProps) {
  const [code, setCode] = useState<string[]>(new Array(6).fill(""));
  const { campaignCode, setCampaignCode, setIsSecretaryFlow } = useAppContext();
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams) {
      const codeFromParams = searchParams.get("code");
      if (codeFromParams) {
        const formattedCode = codeFromParams.split("?")[0].toUpperCase().split("").slice(0, 6);
        setCode(formattedCode);
        
        if (formattedCode.length === 6) {
          trackCodeVisit(formattedCode.join(""));
        }
      }
    }
  }, [searchParams]);

  const trackCodeVisit = async (codeString: string) => {
    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/campaigns/campaign-code-visit-count/${codeString}`,
        { method: 'PUT' }
      );
    } catch (error) {
      console.error('Error tracking code visit:', error);
    }
  };

  const trackBookingStarted = async (codeString: string) => {
    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/campaigns/campaign-code-booking-started/${codeString}`,
        { method: 'PUT' }
      );
    } catch (error) {
      console.error('Error tracking booking started:', error);
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter") {
      validateCode(true);
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    const pasteData = event.clipboardData.getData("Text");
    if (/^[a-zA-Z0-9]*$/.test(pasteData)) {
      const pastedCode = pasteData.slice(0, 6).toUpperCase().split("");
      setCode([...pastedCode, ...new Array(6 - pastedCode.length).fill("")]);
      event.preventDefault();
      const lastFilledIndex = pastedCode.findIndex((char) => char === "");
      const focusIndex = lastFilledIndex === -1 ? 5 : lastFilledIndex - 1;
      document.getElementById(`input-${focusIndex}`)?.focus();
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (event.key === "Backspace" && code[index] === "") {
      if (index > 0) {
        document.getElementById(`input-${index - 1}`)?.focus();
      }
    }
  };

  const handleInputChange = (value: string, index: number) => {
    if (/^[a-zA-Z0-9]*$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value.toUpperCase();
      setCode(newCode);

      if (value && index < 5) {
        document.getElementById(`input-${index + 1}`)?.focus();
      }
    }
  };

  const validateCode = async (updateData = false) => {
    const codeString = code.join("");
    if (codeString.length !== 6) {
      setMessage("Please enter a 6-character code.");
      return;
    }
    setIsLoading(true);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/campaigns/validate-code/${codeString}`
      );
      const result = await response.json();

      if (result.data?.status === "valid") {
        await trackBookingStarted(codeString);
        
        setMessage("Code is valid. Proceeding...");
        setCampaignCode(codeString);
        if (updateData && result.data.assignedUser) {
          // console.log("assignedUser", result.data.assignedUser);
          const userData = {
            name: result.data.assignedUser.firstName,
            mobilePrimary: result.data.assignedUser.phone,
            email: result.data.assignedUser.email,
          };
          localStorage.setItem("FormData", JSON.stringify(userData));
        }
        if (updateData && result.data.isCodeAssignedToSecretary) {
          // console.log("isCodeAssignedToSecretary", result.data.isCodeAssignedToSecretary);
          setIsSecretaryFlow(true);
        }
        // console.log("secretary flow", result.data);
        onValidation();
      } else {
        setMessage("Invalid code. Please try again.");
      }
    } catch (error) {
      setMessage("An error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.mainDiv} onKeyDown={handleKeyPress}>
      <img src={logo.src} alt="logo" className={styles.logo} />
      <div className={styles.title}>Wonder on Wheels</div>
      <div className={styles.inputContainer}>
        <p className={styles.prompt}>Enter your password to continue</p>
        {message && <p className={styles.message}>{message}</p>}
        <div className={styles.codeInput}>
          {code.map((char, index) => (
            <input
              key={index}
              id={`input-${index}`}
              type="text"
              maxLength={1}
              className={styles.inputBox}
              value={char}
              onChange={(e) => handleInputChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
            />
          ))}
        </div>
        {/* <button
          className={styles.continueButton}
          onClick={validateCode}
          disabled={isLoading}
        >
          {isLoading ? (
            <AiOutlineLoading3Quarters className={styles.spinner} />
          ) : (
            <>
              Continue <IoIosArrowForward />
            </>
          )}
        </button> */}
        <div className={styles.buttonContainer}>
          <CustomButton
            text="Continue"
            onClick={() => {
              validateCode(true);
            }}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}
