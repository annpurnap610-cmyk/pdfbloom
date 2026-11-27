/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

export const NativeBanner: React.FC = () => {
  const containerId = 'container-41332934f004849f07d0798afa26eec0';
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = 'https://bicea.org/21/41332934f004849f07d0798afa26eec0';

    const targetDiv = document.getElementById(containerId);
    if (targetDiv) {
      targetDiv.appendChild(script);
    }
  }, []);

  return (
    <div className="my-6 p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col items-center justify-center">
      <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-2 font-semibold">Sponsored Advertisement</p>
      <div id={containerId} className="w-full flex justify-center items-center min-h-[100px]"></div>
    </div>
  );
};
