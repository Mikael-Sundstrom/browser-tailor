window.addEventListener("copy", event => {
  if (!event.isTrusted || !event.clipboardData) return;

  const target = event.composedPath()[0];
  if (target instanceof HTMLInputElement && target.type === "password") return;
  const isField = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
  const text = isField && target.selectionStart != null
    ? target.value.slice(target.selectionStart, target.selectionEnd)
    : window.getSelection()?.toString();
  if (!text) return;

  event.clipboardData.clearData();
  event.clipboardData.setData("text/plain", text);
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);
