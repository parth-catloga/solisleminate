"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

interface PreloaderProps {
  onFinish: () => void;
}

const finalLogo = "/images/logo.webp"; // replace with your logo
const randomWords = [
  "Wolis", "Fabolis", "Febris", "Pastelium", "Woodolis",
  "Morpinchh", "Wolis", "Pastelium", "Woodolis", "Morpinchh"
];

export default function PreloaderHome({ onFinish }: PreloaderProps) {
  const [currentText, setCurrentText] = useState<string>("");
  const [step, setStep] = useState(0);
  const [showLogo, setShowLogo] = useState(false);
  const [logoStep, setLogoStep] = useState(0); // step-by-step reveal
  const [shutter, setShutter] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (step < 20) {
      // Random blurred text
      const randomIndex = Math.floor(Math.random() * randomWords.length);
      setCurrentText(randomWords[randomIndex]);
      timer = setTimeout(() => setStep(step + 1), 100);
    } else if (!showLogo) {
      // Start logo reveal
      setCurrentText("");
      setShowLogo(true);
    }

    return () => clearTimeout(timer);
  }, [step, showLogo]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showLogo && logoStep < 10) {
      // Step-by-step reveal: gradually decrease blur and increase opacity
      timer = setTimeout(() => setLogoStep(logoStep + 1), 150); // 10 steps x 150ms = 1.5s
    } else if (logoStep === 10) {
      // Logo fully revealed, start shutter after short delay
      timer = setTimeout(() => {
        setShutter(true);
        setTimeout(() => onFinish(), 700); // shutter duration
      }, 500);
    }
    return () => clearTimeout(timer);
  }, [showLogo, logoStep, onFinish]);

  // Calculate blur and opacity based on logoStep
  const blurValue = 20 - logoStep * 2; // from 20px to 0px
  const opacityValue = logoStep * 0.1; // from 0 to 1

  return (
    <div
      className={`fixed inset-0 bg-white flex items-center justify-center z-50 flex-col transform transition-transform duration-700 ease-in-out ${shutter ? "-translate-y-[100vh]" : "translate-y-0"
        }`}
    >
      {/* Random blurred text */}
      {!showLogo && (
        <div className="text-[50px] font-sans font-bold uppercase tracking-widest blur-xs animate-pulse text-[#6b3e2c]">
          {currentText}
        </div>
      )}

      {/* Logo gradually revealed */}
      {showLogo && (
        <Image
          src={finalLogo}
          alt="Logo"
          width={300}
          height={60}
          style={{
            filter: `blur(${blurValue}px)`,
            opacity: opacityValue,
            transition: "filter 150ms linear, opacity 150ms linear",
          }}
        />
      )}
    </div>
  );
}
