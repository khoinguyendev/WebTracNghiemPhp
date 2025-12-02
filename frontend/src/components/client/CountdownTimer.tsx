import { useEffect, useState } from "react";

interface Props {
  time: number; // phút
}

const CountdownTimer = ({ time }: Props) => {
  const totalSeconds = time * 60;

  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) {
        setSecondsLeft(0);
        console.log("Hết thời gian!");
        return;
    }

    const interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft]);

  // Tính phút & giây
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className="flex items-center justify-center w-full gap-4 count-down-main">
      {/* Minutes */}
      <div className="timer w-16">
        <div className="bg-indigo-600 py-4 px-2 rounded-lg overflow-hidden">
          <h3 className="countdown-element minutes font-Cormorant font-semibold text-2xl text-white text-center">
            {String(minutes).padStart(2, "0")}
          </h3>
        </div>
      </div>

      <h3 className="font-manrope font-semibold text-2xl text-gray-900">:</h3>

      {/* Seconds */}
      <div className="timer w-16">
        <div className="bg-indigo-600 py-4 px-2 rounded-lg overflow-hidden">
          <h3 className="countdown-element seconds font-Cormorant font-semibold text-2xl text-white text-center animate-countinsecond">
            {String(seconds).padStart(2, "0")}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
