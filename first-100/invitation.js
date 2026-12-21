const match = /^#(staging\/)?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.exec(location.hash);
if (match) {
  const link = document.getElementById("open");
  const scheme = match[1] ? "xyz.allet.staging" : "xyz.allet";
  link.href = scheme + "://first-100/redeem?id=" + match[2];
  link.hidden = false;
  document.getElementById("instructions").textContent =
    "On your iPhone, sign in to the Allet account you joined with. Apple will confirm your free month. Nothing renews.";
  history.replaceState(null, "", location.pathname);
}
