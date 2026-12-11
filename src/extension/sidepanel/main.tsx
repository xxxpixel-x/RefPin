import { localeReady } from '../../i18n/core';
import React from 'react';
import ReactDOM from 'react-dom/client';
import '../../index.css';
import { installTooltips } from '../../components/ui/tooltip';
import { SidePanelApp } from './SidePanelApp';

installTooltips();

void localeReady.then(() => {
  ReactDOM.createRoot(document.getElementById('sidepanel-root')!).render(
    <React.StrictMode>
      <SidePanelApp />
    </React.StrictMode>,
  );
});
