export default function (pi: ExtensionAPI) {
  pi.on("session_start", (_event, ctx) => {
    ctx.ui.setHiddenThinkingLabel("🤔 Thinking...");
  });
}
