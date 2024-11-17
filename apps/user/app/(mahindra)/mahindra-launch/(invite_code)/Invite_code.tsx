import { useEffect, useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import styles from "./invite_code.module.scss";
import logo from "../../../../assets/logo.png";
import { useSearchParams } from "next/dist/client/components/navigation";

interface InviteCodeProps {
  onValidation: () => void;
}

export default function InviteCode({ onValidation }: InviteCodeProps) {
  const [code, setCode] = useState<string[]>(new Array(6).fill(""));
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    // populate the code from request params if any
    const codeFromParams = searchParams.get("code");
    if (codeFromParams) {
      setCode(codeFromParams.split(""));
    }
  }, []);

  //Fetch data from the local storage
  const getStoredData = () => {
    const storedData =
      typeof window !== "undefined"
        ? localStorage.getItem("codeValidationData")
        : null;
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      const currentTime = new Date().getTime();
      // If the data is expired (more than 30 minutes), remove it
      if (currentTime - parsedData.timestamp > 60 * 60 * 1000) {
        if (typeof window !== "undefined") {
          localStorage.removeItem("codeValidationData");
        }
        return null;
      }
      return parsedData.data;
    }
    return null;
  };

  // Helper function to store data in localStorage with expiration time
  const storeData = (data: any) => {
    const currentTime = new Date().getTime();
    const dataToStore = {
      data,
      timestamp: currentTime,
    };
    if (typeof window !== "undefined") {
      localStorage.setItem("codeValidationData", JSON.stringify(dataToStore));
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    const pasteData = event.clipboardData.getData("Text");
    if (/^[a-zA-Z0-9]*$/.test(pasteData)) {
      const pastedCode = pasteData.slice(0, 6).toUpperCase().split("");
      setCode([...pastedCode, ...new Array(6 - pastedCode.length).fill("")]);
      event.preventDefault(); // Prevent the default paste behavior
      // Focus on the last non-empty input box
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
      newCode[index] = value.toUpperCase(); // Ensuring uppercase
      setCode(newCode);

      // Auto-focus next input if not the last
      if (value && index < 5) {
        document.getElementById(`input-${index + 1}`)?.focus();
      }
    }
  };

  const validateCode = async () => {
    const codeString = code.join("");
    if (codeString.length !== 6) {
      setMessage("Please enter a 6-character code.");
      return;
    }

    setIsLoading(true); // Start loading

    // Store the codeString in localStorage with the name "campainCode"
    if (typeof window !== "undefined") {
      localStorage.setItem("campainCode", codeString);
    }

    // Check if we have valid cached data
    const cachedData = getStoredData();
    if (cachedData) {
      if (cachedData.status === "valid") {
        setMessage("Code is valid. Proceeding...");
        onValidation();
      } else {
        setMessage("Invalid code. Please try again.");
      }
      setIsLoading(false); // Stop loading
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/campaigns/validate-code/${codeString}`
      );
      const result = await response.json();

      if (result.data?.status === "valid") {
        setMessage("Code is valid. Proceeding...");
        storeData(result.data);
        onValidation();
      } else {
        setMessage("Invalid code. Please try again.");
      }
    } catch (error) {
      setMessage("An error occurred. Please try again later.");
    } finally {
      setIsLoading(false); // Stop loading
    }
  };

  return (
    <div className={styles.mainDiv}>
      <img src={logo.src} alt="logo" className={styles.logo} />
      <div className={styles.title}>Wonder on Wheels</div>
      <div className={styles.inputContainer}>
        <p className={styles.prompt}>Enter the invite code to continue</p>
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
        <button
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
        </button>
      </div>
    </div>
  );
}
