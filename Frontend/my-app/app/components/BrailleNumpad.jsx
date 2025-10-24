"use client";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardContent } from "./ui/card";
export default function BrailleNumpad({ onSubmitPin }) {
  const [pin, setPin] = useState("");
  const [brailleMode, setBrailleMode] = useState(false);

  const handleClick = (digit) => setPin((prev) => prev + digit);
  const handlePatternChange = (e) => setPin(e.target.value);
  const handleClear = () => setPin("");
  const handleSubmit = () => onSubmitPin && onSubmitPin(pin);

  return (
    <Card className="max-w-md mx-auto mt-10 p-4 shadow-lg rounded-2xl">
      <CardHeader className="text-center text-lg font-bold">Braille Numpad</CardHeader>
      <CardContent className="flex flex-col items-center space-y-4">
        <label>
          <input type="checkbox" checked={brailleMode} onChange={() => setBrailleMode(!brailleMode)} />
          Braille dot pattern mode
        </label>
        {brailleMode ? (
          <input
            type="text"
            placeholder="Enter Braille dot string (e.g., 100110)"
            value={pin}
            onChange={handlePatternChange}
            className="border rounded px-2 py-1"
          />
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {[1,2,3,4,5,6,7,8,9,0].map(digit => (
              <Button key={digit} className="h-16 w-16 rounded-full text-xl" onClick={() => handleClick(digit)}>
                {digit}
              </Button>
            ))}
          </div>
        )}
        <div className="flex gap-3 mt-4">
          <Button variant="destructive" onClick={handleClear}>Clear</Button>
          <Button variant="default" onClick={handleSubmit}>Submit</Button>
        </div>
        <p className="text-gray-500 mt-2">PIN: {pin}</p>
      </CardContent>
    </Card>
  );
}
