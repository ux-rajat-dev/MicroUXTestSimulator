import React, { useState } from 'react';
import { SketchPicker } from 'react-color';

function AccessibilityChecker() {
  const [bgColor, setBgColor] = useState('#ffffff');
  const [textColor, setTextColor] = useState('#000000');

  // Convert hex to RGB
  const hexToRgb = (hex) => {
    const cleanHex = hex.replace('#', '');
    const bigint = parseInt(cleanHex, 16);
    return {
      r: (bigint >> 16) & 255,
      g: (bigint >> 8) & 255,
      b: bigint & 255,
    };
  };

  // Calculate relative luminance
  const luminance = ({ r, g, b }) => {
    const a = [r, g, b].map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  };

  // Calculate contrast ratio
  const contrastRatio = (hex1, hex2) => {
    const L1 = luminance(hexToRgb(hex1));
    const L2 = luminance(hexToRgb(hex2));
    const lighter = Math.max(L1, L2);
    const darker = Math.min(L1, L2);
    return ((lighter + 0.05) / (darker + 0.05)).toFixed(2);
  };

  const ratio = contrastRatio(bgColor, textColor);
  const passAA = ratio >= 4.5;
  const passAAA = ratio >= 7;

  return (
    <div style={{ fontFamily: 'Saira, sans-serif', padding: '20px' }}>
      <h2>Accessibility Contrast Checker</h2>
      <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap' }}>
        <div>
          <h4>Background Color</h4>
          <SketchPicker
            color={bgColor}
            onChangeComplete={(color) => setBgColor(color.hex)}
          />
        </div>
        <div>
          <h4>Text Color</h4>
          <SketchPicker
            color={textColor}
            onChangeComplete={(color) => setTextColor(color.hex)}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: bgColor,
          color: textColor,
          borderRadius: '8px',
          textAlign: 'center',
          fontSize: '18px',
        }}
      >
        Sample Text
      </div>

      <div style={{ marginTop: '20px', fontSize: '16px' }}>
        <p>
          Contrast Ratio: <b>{ratio}:1</b>
        </p>
        <p>
          AA (Normal Text): {passAA ? '✅ Pass' : '❌ Fail'} | AAA (Normal
          Text): {passAAA ? '✅ Pass' : '❌ Fail'}
        </p>
      </div>
    </div>
  );
}

export default AccessibilityChecker;
