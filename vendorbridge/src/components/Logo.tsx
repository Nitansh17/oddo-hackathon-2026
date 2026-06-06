/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = '', size = 48 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1000 1000"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Gradients matching the beautiful green transition of the logo */}
        <linearGradient id="vbGradient" x1="500" y1="150" x2="500" y2="850" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#44c356" />
          <stop offset="35%" stopColor="#2ca340" />
          <stop offset="70%" stopColor="#15833c" />
          <stop offset="100%" stopColor="#054d1d" />
        </linearGradient>
      </defs>

      {/* Main Combined "VB" Letterforms */}
      <g>
        {/* 
          Main body of merged V and B including the growth arrow
        */}
        <path
          d="M150 242.4
             C150 242.4 177.3 242.4 227.3 242.4
             C245.5 242.4 294.6 348.5 318.2 419.7
             C331.8 460.6 345.5 507.6 374.5 609.1
             C401.8 518.2 456.4 345.5 487.3 242.4
             H718.2
             C818.2 242.4 831.8 242.4 831.8 359.1
             C831.8 440.9 763.6 445.5 736.4 466.7
             C809.1 483.3 845.5 540.9 845.5 631.8
             C845.5 754.5 731.8 818.2 618.2 818.2
             C560.3 818.2 505.8 818.2 460.3 800.0
             C390.9 836.4 266.7 810.6 195.5 715.2
             C190.9 709.1 236.4 672.7 265.5 659.1
             C272.7 655.8 281.8 662.1 286.4 668.2
             C313.6 704.5 354.5 727.3 413.6 731.8
             V521.2
             H481.8
             V348.5
             H513.6
             V440.9
             C513.6 440.9 572.7 440.9 618.2 440.9
             C654.5 431.8 700.0 422.7 754.5 363.6
             C727.3 413.6 681.8 433.3 640.9 440.9
             C672.7 445.5 700.0 454.5 718.2 466.7
             C727.3 472.7 733.3 481.8 733.3 490.9
             C722.7 518.2 686.4 545.5 650.0 572.7
             C636.4 547.0 638.2 522.7 668.2 500.0
             L531.8 536.4
             L540.9 465.1
             L568.2 481.8
             C590.9 459.1 631.8 436.4 663.6 427.3
             L718.2 363.6
             H618.2
             C611.5 363.6 595.5 400.0 550.0 490.9
             C522.7 545.5 522.7 622.7 522.7 622.7
             H581.8
             L618.2 590.9
             C672.7 545.5 777.3 609.1 777.3 677.3
             C777.3 759.1 700.0 759.1 613.6 759.1
             C527.3 759.1 488.3 754.5 431.8 731.8
             C390.9 762.1 336.4 781.8 281.8 781.8
             C245.5 781.8 213.6 777.3 195.5 768.2
             L150 242.4Z"
          fill="url(#vbGradient)"
        />
      </g>

      {/* The White Suspension Bridge overlay, spanning elegantly across the lower arc */}
      <g>
        {/* Bridge deck background */}
        <path
          d="M185 661.1C350 580 650 580 815 661.1C815 661.1 820 671.1 790 681.1C650 640 350 640 210 681.1C180 671.1 185 661.1 185 661.1Z"
          fill="#FFFFFF"
        />

        {/* Bridge Towers and Cables */}
        {/* Left main tower */}
        <rect x="382" y="525" width="12" height="110" rx="3" fill="#FFFFFF" />
        {/* Right main tower */}
        <rect x="600" y="525" width="12" height="110" rx="3" fill="#FFFFFF" />

        {/* Cable Swoops (Catenary Curves) */}
        {/* Main cable */}
        <path
          d="M195 658C250 635 340 595 385 540C395 565 470 615 500 615C530 615 595 565 605 540C650 595 740 635 795 658"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Vertical suspension rods (Hangers) */}
        {/* Left outer span */}
        <line x1="305" y1="640" x2="305" y2="615" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="330" y1="635" x2="330" y2="595" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="355" y1="630" x2="355" y2="565" stroke="#FFFFFF" strokeWidth="3" />

        {/* Center span */}
        <line x1="415" y1="620" x2="415" y2="554" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="440" y1="618" x2="440" y2="580" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="465" y1="616" x2="465" y2="600" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="515" y1="616" x2="515" y2="600" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="540" y1="618" x2="540" y2="580" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="565" y1="620" x2="565" y2="554" stroke="#FFFFFF" strokeWidth="3" />

        {/* Right outer span */}
        <line x1="625" y1="630" x2="625" y2="565" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="650" y1="635" x2="650" y2="595" stroke="#FFFFFF" strokeWidth="3" />
        <line x1="675" y1="640" x2="675" y2="615" stroke="#FFFFFF" strokeWidth="3" />
      </g>

      {/* Under-bridge reflection lines representing flowing river reflections */}
      <g>
        {/* Reflection Line 1 */}
        <rect x="280" y="730" width="440" height="18" rx="9" fill="#15833C" />
        {/* Reflection Line 2 */}
        <rect x="350" y="765" width="300" height="14" rx="7" fill="#15833C" />
        {/* Reflection Line 3 */}
        <rect x="400" y="795" width="200" height="12" rx="6" fill="#15833C" />
        {/* Reflection Line 4 */}
        <rect x="450" y="820" width="100" height="10" rx="5" fill="#15833C" />
      </g>
    </svg>
  );
}
