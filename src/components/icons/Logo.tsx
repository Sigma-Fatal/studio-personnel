import React from 'react';

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path d="M5 5V35H12.5L20 20L12.5 5H5Z" className="fill-primary" />
      <path d="M20 20L27.5 35H35V5H27.5L20 20Z" className="fill-current" />
    </svg>
  );
};

export default Logo;
