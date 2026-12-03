document.querySelectorAll(".credential").forEach((detail) =>
  detail.addEventListener("toggle", () => {
    if (detail.open)
      document.querySelectorAll(".credential").forEach((other) => {
        if (other !== detail) other.open = false;
      });
  }),
);
