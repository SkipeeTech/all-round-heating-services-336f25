/**
 * Main Nav component router
 * Routes to appropriate variant based on sectionIndices.nav (0, 1, or 2).
 */

import React from "react";
import { NavVariant0 } from "./variants/NavVariant0";
import { NavVariant1 } from "./variants/NavVariant1";
import { NavVariant2 } from "./variants/NavVariant2";
import type { NavProps } from "./types";

export function Nav({ siteData, Button }: NavProps) {
  const sectionIndices = siteData.sectionIndices || {
    nav: 0,
    hero: 0,
    about: 0,
    services: 0,
    contact: 0,
    footer: 0,
  };
  const index = sectionIndices.nav % 3;

  switch (index) {
    case 0:
      return <NavVariant0 siteData={siteData} Button={Button} />;
    case 1:
      return <NavVariant1 siteData={siteData} Button={Button} />;
    case 2:
      return <NavVariant2 siteData={siteData} Button={Button} />;
    default:
      return <NavVariant0 siteData={siteData} Button={Button} />;
  }
}

export default Nav;

