'use client'
import React, { useState } from 'react'
import MegaManuTabs from './MegaManuTabs'
import MegaMenuGeneralTab from './MegaMenuGeneralTab'
import MegaMenuApplicationsTab from './MegaMenuApplicationsTab'
import MegaMenuIntegrationsTab from './MegaMenuIntegrationsTab'
import MegaMenuComponentsTab from './MegaMenuComponentsTab'
import MegaMenuAuthenticationTab from './MegaMenuAuthenticationTab'
import MegaMenuMiscellaneousTab from './megaMenuMiscellaneousTab/MegaMenuMiscellaneousTab'

const MegaMenu = () => {
  const [activeMegaManu, setActiveMegaManu] = useState("nxl-mega-menu-sm")
  const handleTabClick = (tab_class) => {
    setActiveMegaManu(`${tab_class} show`)
  }


}

export default MegaMenu