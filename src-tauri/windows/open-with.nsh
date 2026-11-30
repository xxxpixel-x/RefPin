; Windows 仅注册“打开方式”候选，不写 .pdf 默认值或 UserChoice。
!macro NSIS_HOOK_POSTINSTALL
  WriteRegStr SHCTX "Software\Classes\RefPin.pdf" "" "RefPin PDF"
  WriteRegStr SHCTX "Software\Classes\RefPin.pdf\DefaultIcon" "" '"$INSTDIR\${MAINBINARYNAME}.exe",0'
  WriteRegStr SHCTX "Software\Classes\RefPin.pdf\shell\open\command" "" '"$INSTDIR\${MAINBINARYNAME}.exe" "%1"'
  WriteRegStr SHCTX "Software\Classes\.pdf\OpenWithProgids" "RefPin.pdf" ""
!macroend

!macro NSIS_HOOK_POSTUNINSTALL
  DeleteRegValue SHCTX "Software\Classes\.pdf\OpenWithProgids" "RefPin.pdf"
  DeleteRegKey SHCTX "Software\Classes\RefPin.pdf"
!macroend
