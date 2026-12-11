import { localeReady } from '../../i18n/core';
import React from 'react';
import ReactDOM from 'react-dom/client';
import '../../index.css';
import { installTooltips } from '../../components/ui/tooltip';
import { PdfTranslateApp } from './PdfTranslateApp';

installTooltips();

void localeReady.then(() => {
  ReactDOM.createRoot(document.getElementById('pdf-translate-root')!).render(
    <React.StrictMode>
      <PdfTranslateApp />
    </React.StrictMode>,
  );
});
