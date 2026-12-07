for (const button of document.querySelectorAll(".commands button")) {
  button.addEventListener("click", async () => {
    const block = button.closest(".commands");
    const status = block.querySelector("[role=status]");
    try {
      await navigator.clipboard.writeText(block.querySelector("code").textContent);
      status.textContent = "복사됨";
    } catch {
      status.textContent = "아래 명령을 선택해 복사하세요.";
    }
  });
}
