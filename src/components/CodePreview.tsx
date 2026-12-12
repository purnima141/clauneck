"use client";

import { useEffect, useState } from "react";

export function CodePreview() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="code-preview"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.5s ease",
      }}
    >
      <div className="code-line">
        <span className="code-keyword">const</span>{" "}
        <span className="code-var">success</span> ={" "}
        <span className="code-string">&quot;Guaranteed&quot;</span>;
      </div>
      <div className="code-line">
        <span className="code-keyword">await</span>{" "}
        <span className="code-func">growYourBusiness</span>();
      </div>
    </div>
  );
}

