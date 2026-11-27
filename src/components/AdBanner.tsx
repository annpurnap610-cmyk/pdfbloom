/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

export const AdBanner: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = '';

    const script1 = document.createElement('script');
    script1.innerHTML = `
      atOptions = {
        'key' : 'b17edb64d1936be8c547037f7f027631',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
      };
    `;

    const script2 = document.createElement('script');
    script2.type = 'text/javascript';
    script2.async = true;
    script2.setAttribute('data-cfasync', 'false');
    script2.src = 'https://bicea.org/22/b17edb64d1936be8c547037f7f027631';

    containerRef.current.appendChild(script1);
    containerRef.current.appendChild(script2);
  }, []);

  return (
    <div className="flex justify-center items-center my-4 overflow-hidden">
      <div ref={containerRef} className="min-h-[50px] min-w-[320px] flex justify-center items-center bg-slate-100 rounded-lg border border-slate-200"></div>
    </div>
  );
};
