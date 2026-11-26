import React, { useCallback, useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { MotionConfig, motion } from "motion/react";
import {
  Check,
  Copy,
  Download,
  Gift,
  Link2,
  Printer,
  QrCode,
  RefreshCw,
  Share2,
  Smartphone,
  Sparkles,
  TicketPercent,
  Users,
} from "lucide-react";
import { VITE_BACKEND_URL } from "../../apiConfig";

const slugifyFilename = (name) => {
  const cleaned = (name || "interface-hub")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${cleaned || "interface-hub"}-referral-coupon-qr.svg`;
};

const HOW_IT_WORKS_STEPS = [
  {
    step: "Step 1",
    title: "Display your QR",
    description:
      "Place the QR code at your billing counter, store entrance, or promotional material.",
    icon: QrCode,
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
  },
  {
    step: "Step 2",
    title: "Customer scans",
    description:
      "Customers scan the code and open your shop's joining page.",
    icon: Smartphone,
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200/80",
  },
  {
    step: "Step 3",
    title: "Choose a program",
    description:
      "Customers can choose the available Referral or Coupon program and complete signup.",
    icon: Gift,
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  },
];

const HELPFUL_TIPS = [
  "Place it near your billing counter.",
  "Print and display it where customers can easily scan.",
  "Share the join link through WhatsApp or other channels.",
  "Keep the QR code clean and unobstructed.",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

const JoinQrPage = () => {
  const [joinUrl, setJoinUrl] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [shareFeedback, setShareFeedback] = useState("");
  const [actionNotice, setActionNotice] = useState("");

  const fetchJoinLink = useCallback(async () => {
    setLoading(true);
    setError("");
    setActionNotice("");
    setShareFeedback("");

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${VITE_BACKEND_URL}/api/shopkeeper/join-link`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || `Request failed with status ${res.status}`);
      }

      const resolvedUrl = typeof data.joinUrl === "string" ? data.joinUrl.trim() : "";
      if (!resolvedUrl) {
        throw new Error("Join URL is missing from server response");
      }

      setJoinUrl(resolvedUrl);
      setCompanyName(typeof data.companyName === "string" ? data.companyName.trim() : "");
    } catch (err) {
      console.error("Failed to fetch shopkeeper join link:", err);
      setJoinUrl("");
      setError("We couldn't load your join QR code right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJoinLink();
  }, [fetchJoinLink]);

  const copyToClipboard = useCallback(async (text) => {
    if (!text) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      const successful = document.execCommand("copy");
      document.body.removeChild(textarea);
      return successful;
    } catch (err) {
      console.error("Clipboard copy failed:", err);
      return false;
    }
  }, []);

  const handleCopyLink = async () => {
    if (!joinUrl) return;
    const ok = await copyToClipboard(joinUrl);
    if (ok) {
      setCopied(true);
      setActionNotice("Join link copied to clipboard.");
      setTimeout(() => {
        setCopied(false);
        setActionNotice("");
      }, 2200);
    } else {
      setCopied(false);
      setActionNotice("Unable to copy automatically. Select and copy the link below.");
    }
  };

  const handleDownloadSvg = () => {
    if (!joinUrl) return;
    const svg = document.getElementById("shop-join-qr");
    if (!svg) {
      console.error("QR SVG element not found for download.");
      setActionNotice("Unable to download QR code right now.");
      return;
    }

    try {
      const serializer = new XMLSerializer();
      const serialized = serializer.serializeToString(svg);
      const hasXmlns = serialized.includes('xmlns="http://www.w3.org/2000/svg"');
      const svgContent = hasXmlns
        ? serialized
        : serialized.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');

      const blob = new Blob([svgContent], { type: "image/svg+xml;charset=utf-8" });
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = slugifyFilename(companyName);
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);

      setActionNotice(`Downloaded ${slugifyFilename(companyName)}.`);
      setTimeout(() => setActionNotice(""), 2400);
    } catch (err) {
      console.error("Failed to download QR SVG:", err);
      setActionNotice("Couldn't download the SVG file. Please try again.");
    }
  };

  const handlePrintQr = () => {
    if (!joinUrl) return;
    const svg = document.getElementById("shop-join-qr");
    if (!svg) {
      window.print();
      return;
    }

    const printWindow = window.open("", "_blank", "width=760,height=900");
    if (!printWindow) {
      window.print();
      return;
    }

    const serializer = new XMLSerializer();
    const svgMarkup = serializer.serializeToString(svg);
    const safeShopName = (companyName || "Referral & Coupon Program")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
    const safeUrl = joinUrl
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    printWindow.document.open();
    printWindow.document.write(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Print QR - ${safeShopName}</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 40px 24px;
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        color: #0f172a;
        background: #ffffff;
        display: flex;
        justify-content: center;
      }
      .sheet {
        width: 100%;
        max-width: 480px;
        border: 1.5px solid #e2e8f0;
        border-radius: 24px;
        padding: 36px 28px;
        text-align: center;
      }
      .brand {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #4f46e5;
        margin-bottom: 10px;
      }
      .shop {
        font-size: 26px;
        font-weight: 700;
        color: #0f172a;
        margin: 0 0 6px;
      }
      .tag {
        display: inline-block;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #059669;
        background: #ecfdf5;
        border: 1px solid #a7f3d0;
        border-radius: 999px;
        padding: 4px 12px;
        margin-bottom: 24px;
      }
      .qr-box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        border-radius: 20px;
        border: 1px solid #e2e8f0;
        background: #ffffff;
        margin-bottom: 20px;
      }
      .qr-box svg {
        width: 240px;
        height: 240px;
        display: block;
      }
      .instruction {
        font-size: 15px;
        line-height: 1.5;
        color: #334155;
        margin: 0 0 14px;
      }
      .url {
        font-size: 12px;
        color: #64748b;
        word-break: break-all;
        margin: 0;
      }
      @media print {
        body { padding: 16px; }
        .sheet { border: 1px solid #cbd5e1; }
      }
    </style>
  </head>
  <body>
    <main class="sheet">
      <div class="brand">Interface Hub · Referral &amp; Coupon</div>
      <h1 class="shop">${safeShopName}</h1>
      <div class="tag">SCAN TO JOIN</div>
      <div class="qr-box">${svgMarkup}</div>
      <p class="instruction">Scan this code to explore our Referral and Coupon programs.</p>
      <p class="url">${safeUrl}</p>
    </main>
    <script>
      window.addEventListener("load", function () {
        setTimeout(function () {
          window.focus();
          window.print();
        }, 120);
      });
    </script>
  </body>
</html>`);
    printWindow.document.close();
  };

  const handleShareLink = async () => {
    if (!joinUrl) return;
    const shareTitle = companyName
      ? `${companyName} — Referral & Coupon Invite`
      : "Join our Referral & Coupon Program";
    const shareText = companyName
      ? `Scan or open this link to join ${companyName}'s Referral & Coupon program:`
      : "Scan or open this link to join our Referral & Coupon program:";

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: joinUrl,
        });
        setShareFeedback("Share sheet opened.");
        setActionNotice("Join link shared.");
        setTimeout(() => {
          setShareFeedback("");
          setActionNotice("");
        }, 2200);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") {
          setShareFeedback("Share cancelled.");
          setTimeout(() => setShareFeedback(""), 1800);
          return;
        }
        console.error("Web Share failed, falling back to clipboard:", err);
      }
    }

    const copiedFallback = await copyToClipboard(joinUrl);
    if (copiedFallback) {
      setCopied(true);
      setShareFeedback("Share unsupported on this browser — link copied instead.");
      setActionNotice("Join link copied to clipboard.");
      setTimeout(() => {
        setCopied(false);
        setShareFeedback("");
        setActionNotice("");
      }, 2600);
    } else {
      setShareFeedback("Could not share or copy automatically.");
    }
  };

  const handleUrlInputFocus = (event) => {
    event.currentTarget.select();
  };

  if (loading) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <div className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2.5">
                <div className="h-4 w-32 rounded-full bg-indigo-100" />
                <div className="h-8 w-60 rounded-lg bg-slate-200" />
                <div className="h-4 w-96 max-w-full rounded bg-slate-100" />
              </div>
              <div className="h-7 w-36 rounded-full bg-emerald-100" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm lg:col-span-7">
              <div className="mx-auto flex max-w-sm flex-col items-center space-y-5">
                <div className="h-4 w-40 rounded bg-slate-100" />
                <div className="h-60 w-60 rounded-2xl border border-slate-200 bg-slate-100" />
                <div className="h-4 w-28 rounded bg-indigo-100" />
                <div className="h-4 w-64 rounded bg-slate-100" />
              </div>
            </div>

            <div className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-5">
              <div className="mb-5 h-6 w-36 rounded bg-slate-200" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="h-24 rounded-xl bg-slate-100" />
                <div className="h-24 rounded-xl bg-slate-100" />
                <div className="h-24 rounded-xl bg-slate-100" />
                <div className="h-24 rounded-xl bg-slate-100" />
              </div>
            </div>
          </div>

          <div className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="h-11 w-full rounded-xl bg-slate-100" />
          </div>
        </div>
      </MotionConfig>
    );
  }

  if (error || !joinUrl) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-rose-200/90 bg-white p-8 text-center shadow-sm"
            role="alert"
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-200">
              <QrCode className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-semibold text-slate-900">
              Unable to Load Join QR Code
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              {error ||
                "Your join link is currently unavailable. Please retry to fetch your QR code."}
            </p>
            <div className="mt-6 flex justify-center">
              <motion.button
                type="button"
                onClick={fetchJoinLink}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                <RefreshCw className="h-4 w-4" />
                Retry
              </motion.button>
            </div>
          </motion.div>
        </div>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="mx-auto max-w-6xl space-y-6 px-4 py-6 text-slate-900 sm:px-6 lg:px-8 print:p-0"
      >
        {/* 3. Page Heading */}
        <motion.header
          variants={cardVariants}
          className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white via-slate-50/70 to-indigo-50/40 p-6 shadow-sm sm:p-7 print:hidden"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
                  <QrCode className="h-5 w-5" />
                </span>
                {/* <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Interface Hub · Referral &amp; Coupon
                </span> */}
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Customer Acquisition
                </h1>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Grow your community and bring customers into your Referral &amp; Coupon programs.
              </p>
              <p className="inline-flex items-center gap-1.5 pt-0.5 text-xs font-medium text-slate-500">
                <Sparkles className="h-3.5 w-3.5 text-violet-500" />
                One QR code. Two ways to engage.
              </p>
            </div>

            <div className="flex items-center self-start md:self-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
                Your QR is active
              </span>
            </div>
          </div>
        </motion.header>

        {/* 4. Main QR Section: Two-Column Layout on Desktop */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Branded QR Display Card */}
          <motion.section
            variants={cardVariants}
            aria-label="Branded QR code card"
            className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-indigo-50/80 via-violet-50/35 to-transparent print:hidden"
            />

            <div className="relative flex flex-col items-center text-center">
              {/* <div className="mb-4 flex w-full flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                  Interface Hub
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Active
                </span>
              </div> */}

              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {companyName || "Your Shop"}
              </h2>

              <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
                SCAN TO JOIN
              </p>

              <div className="mt-5 rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 p-4 shadow-xs sm:p-5">
                <div className="rounded-2xl bg-white p-2 ring-1 ring-slate-100">
                  <QRCodeSVG
                    id="shop-join-qr"
                    value={joinUrl}
                    size={240}
                    includeMargin
                  />
                </div>
              </div>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-600">
                Scan this code to explore our Referral and Coupon programs.
              </p>
            </div>
          </motion.section>

          {/* Right Column: Action Panel */}
          <motion.section
            variants={cardVariants}
            aria-label="QR actions"
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7 lg:col-span-5 print:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Share &amp; Export</h2>
                  <p className="text-xs text-slate-500">
                    Distribute your join link or print a counter-ready QR.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-2">
                {/* 1. Copy Join Link */}
                <motion.button
                  type="button"
                  onClick={handleCopyLink}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group flex flex-col items-start justify-between rounded-xl border p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                    copied
                      ? "border-emerald-300 bg-emerald-50/80 text-emerald-900"
                      : "border-slate-200/90 bg-slate-50/60 text-slate-900 hover:border-indigo-300 hover:bg-indigo-50/50"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                      copied
                        ? "bg-emerald-600 text-white"
                        : "bg-indigo-600 text-white group-hover:bg-indigo-700"
                    }`}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </span>
                  <div className="mt-3">
                    <span className="block text-sm font-semibold">
                      {copied ? "Copied Link" : "Copy Join Link"}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      {copied ? "Ready to paste" : "Copy invite URL"}
                    </span>
                  </div>
                </motion.button>

                {/* 2. Download QR */}
                <motion.button
                  type="button"
                  onClick={handleDownloadSvg}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex flex-col items-start justify-between rounded-xl border border-slate-200/90 bg-slate-50/60 p-4 text-left text-slate-900 transition hover:border-violet-300 hover:bg-violet-50/50 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-white transition group-hover:bg-violet-700">
                    <Download className="h-4 w-4" />
                  </span>
                  <div className="mt-3">
                    <span className="block text-sm font-semibold">Download QR</span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      Vector SVG file
                    </span>
                  </div>
                </motion.button>

                {/* 3. Print QR */}
                <motion.button
                  type="button"
                  onClick={handlePrintQr}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex flex-col items-start justify-between rounded-xl border border-slate-200/90 bg-slate-50/60 p-4 text-left text-slate-900 transition hover:border-slate-300 hover:bg-slate-100/80 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-white transition group-hover:bg-slate-900">
                    <Printer className="h-4 w-4" />
                  </span>
                  <div className="mt-3">
                    <span className="block text-sm font-semibold">Print QR</span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      Counter display sheet
                    </span>
                  </div>
                </motion.button>

                {/* 4. Share Link */}
                <motion.button
                  type="button"
                  onClick={handleShareLink}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex flex-col items-start justify-between rounded-xl border border-slate-200/90 bg-slate-50/60 p-4 text-left text-slate-900 transition hover:border-emerald-300 hover:bg-emerald-50/50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white transition group-hover:bg-emerald-700">
                    <Share2 className="h-4 w-4" />
                  </span>
                  <div className="mt-3">
                    <span className="block text-sm font-semibold">Share Link</span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      Send via apps
                    </span>
                  </div>
                </motion.button>
              </div>
            </div>

            <div className="mt-5 min-h-[2.5rem] rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs text-slate-600">
              <div aria-live="polite" className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-700">
                  {actionNotice ||
                    shareFeedback ||
                    "Customers choose between Referral and Coupon after scanning based on program setup."}
                </span>
                {copied && (
                  <motion.span
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800"
                  >
                    <Check className="h-3 w-3" />
                    Copied
                  </motion.span>
                )}
              </div>
            </div>
          </motion.section>
        </div>

        {/* 5. Join URL Display */}
        <motion.section
          variants={cardVariants}
          aria-label="Join URL"
          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 print:hidden"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                <Link2 className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="shop-join-url-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  Join Link
                </label>
                <input
                  id="shop-join-url-input"
                  type="text"
                  readOnly
                  value={joinUrl}
                  onFocus={handleUrlInputFocus}
                  aria-label="Join URL"
                  className="mt-0.5 w-full truncate rounded-full border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800 select-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:text-sm"
                />
              </div>
            </div>

            <motion.button
              type="button"
              onClick={handleCopyLink}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-4 py-1.5 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:self-end ${
                copied
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy</span>
                </>
              )}
            </motion.button>
          </div>
        </motion.section>

        {/* 6. Explain How Customers Join */}
        <motion.section
          variants={cardVariants}
          aria-labelledby="how-customers-join-heading"
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7 print:hidden"
        >
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-violet-600">
              Customer Journey
            </span>
            <h2
              id="how-customers-join-heading"
              className="mt-1 text-xl font-bold tracking-tight text-slate-900"
            >
              Turn every scan into a new customer
            </h2>
          </div>

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 right-[16.66%] left-[16.66%] hidden h-0.5 bg-gradient-to-r from-indigo-200 via-violet-200 to-emerald-200 md:block"
            />

            {HOW_IT_WORKS_STEPS.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative flex flex-col rounded-xl border border-slate-100 bg-slate-50/60 p-5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border shadow-2xs ${item.badgeClass}`}
                    >
                      <IconComponent className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* 7. Referral and Coupon Highlights */}
        <motion.section
          variants={containerVariants}
          aria-label="Program highlights"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 print:hidden"
        >
          <motion.article
            variants={cardVariants}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-violet-200/80 bg-gradient-to-br from-white via-violet-50/30 to-violet-50/60 p-6 shadow-sm transition"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-violet-700 ring-1 ring-violet-200">
                <Users className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-bold text-slate-900">Referral Program</h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                <span>Invite friends.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                <span>Share referral opportunities.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                <span>Encourage customer growth.</span>
              </li>
            </ul>
          </motion.article>

          <motion.article
            variants={cardVariants}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-white via-emerald-50/30 to-emerald-50/60 p-6 shadow-sm transition"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200">
                <TicketPercent className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-bold text-slate-900">Coupon Program</h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>Discover available offers.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>Access exclusive deals.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>Encourage repeat purchases.</span>
              </li>
            </ul>
          </motion.article>
        </motion.section>

        {/* 8. Helpful Tips */}
        <motion.section
          variants={cardVariants}
          aria-labelledby="helpful-tips-heading"
          className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-6 shadow-2xs print:hidden"
        >
          <h2
            id="helpful-tips-heading"
            className="text-base font-bold tracking-tight text-slate-900"
          >
            Make your QR work for you
          </h2>
          <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {HELPFUL_TIPS.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-2.5 rounded-md border border-slate-200/70 bg-white px-3.5 py-2.5 text-sm text-slate-600"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </motion.div>
    </MotionConfig>
  );
};

export default JoinQrPage;