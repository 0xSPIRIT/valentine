"use client";

import Image from 'next/image';
import { useEffect, useState } from "react";

import { luxury } from './fonts';

const gifs: string[] = [
  '/rose1.gif',
  '/rose2.gif',
  '/dalek1.webp',
];

const negatives: string[] = ["no", "never", "sorry", "nope", "nah", "nay", "can't", "won't", "none", "negative"];

function GifPlayer() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % gifs.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <img className="h-72 w-auto" src={gifs[index]} alt="Animated GIF" />
    </div>
  );
}

// Button props
interface ButtonProps {
  text: string;
  onClick: () => void;
  yesSize?: number;
}

function Button({ text, onClick, yesSize }: ButtonProps) {
  // Only increase size if it's the "Yes" button
  const fontSize = text === "Yes" ? `${yesSize}rem` : "1.5rem";

  return (
    <a
      onClick={onClick}
      className="cursor-pointer bg-pink-400 text-white font-semibold px-4 py-2 rounded-lg drop-shadow-md/25 hover:bg-pink-500 hover:scale-105 transition-transform duration-200 flex items-center justify-center space-x-2"
      style={{ fontSize }}
    >
      {text === "Yes" ? <span>❤️</span> : <span>😖</span>}
      <span>{text}</span>
    </a>
  );
}

interface ValentineProps {
  clickNo: () => void;
  clickYes: () => void;
  yesSize: number;
  noText: string;
}

function Valentine({ clickNo, clickYes, yesSize, noText }: ValentineProps) {
  return (
    <div className="flex flex-col gap-5 bg-white p-8 rounded-3xl drop-shadow-lg/50">
      <p className={`${luxury.className} text-[5rem] leading-none`}> My dearest Chelsea, <br/> Will you be my valentine? 🌹 </p>
      <div className="flex justify-center">
        <GifPlayer />
      </div>
      <div className="flex justify-center gap-4">
        <Button text="Yes" onClick={clickYes} yesSize={yesSize} />
        <div>
        <Button text={noText} onClick={clickNo} />
        </div>
      </div>
    </div>
  );
}

function Yes() {
  return (
    <div className="flex flex-col justify-center items-center">
      <p className={`${luxury.className} text-[4rem]`}> Yay!!!!!!!!!!! :) </p>
      <img alt="cat" src="/cat.gif" className="h-85 w-auto" />
    </div>
  );
}

function HateMe() {
  return (
    <div className="flex flex-col justify-center items-center">
      <p className={`${luxury.className} text-[4rem]`}> U hate me. :( </p>
      <img alt="Hate" src="/sad.gif" className="h-72 w-auto" />
    </div>
  );
}

export default function Home() {
  const [clicked, setClicked] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);

  const [noClicks, setNoClicks] = useState(0);
  const [yesSize, setYesSize] = useState(1.5);
  const [noText, setNoText] = useState("no");

  const [yes, setYes] = useState(false);

  const threshold = 20; // number of "No" clicks before showing HateMe

  const handleClick = () => {
    setClicked(true);

    setTimeout(() => {
      setShowNext(true);
    }, 700);
    setTimeout(() => {
      setFadeIn(true);
    }, 725);
  };

  const handleNo = () => {
    // Increment no clicks
    const newNoClicks = noClicks + 1;
    setNoClicks(newNoClicks);

    // Increase Yes button size slightly
    setYesSize((prev) => prev + 0.5);

    // Pick a random negative text for the No button
    const randomText = negatives[Math.floor(Math.random() * negatives.length)];
    setNoText(randomText);

    // If clicked enough times, go to HateMe
    if (newNoClicks >= threshold) {
      setTimeout(() => setNoClicks(threshold + 1), 100); // small delay to trigger state
    }
  };

  const handleYes = () => {
    setYes(true);
  };

  return (
    <div className="flex w-full min-h-screen items-center justify-center">
      {yes ? (
        <Yes />
      ) : noClicks > threshold ? (
        <HateMe />
      ) : !showNext ? (
        <Image
          onClick={handleClick}
          src="/love-letter.png"
          alt="Love letter"
          width={128}
          height={128}
          className={`cursor-pointer transition-all ease-out duration-400 hover:rotate-12 ${clicked ? "opacity-0 scale-10 pointer-events-none" : "opacity-100"
            }`}
        />
      ) : (
        <div className={`transition-all ease-in duration-300 ${fadeIn ? "opacity-100" : "opacity-0"}`}>
          <Valentine clickNo={handleNo} clickYes={handleYes} yesSize={yesSize} noText={noText} />
        </div>
      )}
    </div>
  );
}
