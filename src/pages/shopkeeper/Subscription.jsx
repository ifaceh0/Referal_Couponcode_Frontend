// import React, { useState, useEffect } from "react";
// import { Loader2, Zap, ArrowRight, ShieldCheck, Mail, Layers, CreditCard, Receipt, Settings } from "lucide-react";
// import { getCurrentUser } from "../../api/signin";

// const SubscriptionDashboard = () => {
//   const [companyEmail, setCompanyEmail] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadUser = async () => {
//       try {
//         const user = await getCurrentUser();
//         const email = user?.["company email"] || user?.email || "Not found";
//         setCompanyEmail(email);
//       } catch (err) {
//         setCompanyEmail("Unable to load");
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadUser();
//   }, []);

//   const isValidEmail = companyEmail && !companyEmail.includes("Not found") && !companyEmail.includes("Unable");
//   const subscriptionUrl = isValidEmail
//     ? `https://subscription-frontend-psi.vercel.app/subscription-dashboard?email=${encodeURIComponent(companyEmail)}`
//     : "#";

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-zinc-50/60 flex flex-col items-center justify-center py-28 text-center">
//         <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mb-3" />
//         <p className="text-zinc-500 text-sm font-medium tracking-wide">Syncing Subscription Parameters...</p>
//       </div>
//     );
//   }

//   const isButtonDisabled = !isValidEmail;

//   return (
//     <div className="min-h-screen bg-zinc-50/60 text-zinc-900 antialiased py-8 relative overflow-hidden">
//       {/* Structural Minimal Background Blur Aura */}
//       <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
      
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Module Main Header Panel */}
//         <header className="mb-8 border-b border-zinc-200/80 pb-6">
//           <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">
//             <ShieldCheck className="w-3.5 h-3.5" />
//             <span>Billing & Governance Node</span>
//           </div>
//           <h1 className="text-2xl md:text-3xl font-extrabold text-zinc-900 tracking-tight">
//             Subscription Workspace
//           </h1>
//           <p className="text-zinc-500 text-sm max-w-2xl font-medium mt-1">
//             Review billing frameworks, access external account statements, control transaction limits, or scale platform capabilities.
//           </p>
//         </header>

//         {/* Full Page Split Architecture Content Grid */}
//         <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
//           {/* Left Block: Core Workspace & Interactive Launcher */}
//           <div className="lg:col-span-7 xl:col-span-8 space-y-6">
//             <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-sm">
//               <h2 className="text-base font-bold text-zinc-800 tracking-tight mb-2">
//                 External Module Integration
//               </h2>
//               <p className="text-zinc-500 text-xs font-medium leading-relaxed mb-6">
//                 Your payment processing engine, history profiles, and credential structures are securely sandbox-hosted outside this primary application cluster. Use the tunnel launcher below to drop cleanly into your active session.
//               </p>

//               {/* Account Status Segment Container */}
//               <div className="bg-zinc-50 border border-zinc-200 p-5 rounded-xl flex flex-col gap-1.5 mb-6 shadow-inner">
//                 <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
//                   <Mail size={12} /> Active Gateway Instance Ident
//                 </span>
//                 <p className={`text-sm font-mono font-bold tracking-tight truncate ${isValidEmail ? 'text-zinc-900' : 'text-rose-600'}`}>
//                   {companyEmail}
//                 </p>
//               </div>

//               {/* Submit / Action Framework */}
//               <div className="space-y-4">
//                 <a
//                   href={subscriptionUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 font-bold text-sm rounded-xl transition-all shadow-sm active:scale-98 w-full sm:w-auto
//                     ${isButtonDisabled
//                       ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed shadow-none'
//                       : 'bg-zinc-900 text-white hover:bg-zinc-800'
//                     }`}
//                   aria-disabled={isButtonDisabled}
//                   onClick={(e) => isButtonDisabled && e.preventDefault()}
//                 >
//                   <span>Launch Subscription Dashboard</span>
//                   <ArrowRight className="h-4 w-4 text-zinc-400 shrink-0" />
//                 </a>

//                 <p className="text-[11px] font-medium text-zinc-400 leading-relaxed">
//                   {isButtonDisabled 
//                     ? "Routing parameters are structurally blocked without an initialization credential trace." 
//                     : "Routing establishes an isolated layer proxy window opening into an encrypted SSL domain."}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Right Block: General Framework Status Metadata Panels */}
//           <aside className="lg:col-span-5 xl:col-span-4 space-y-6">
            
//             {/* Quick Contextual Framework Card Info */}
//             <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
//               <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
//                 <Layers className="w-4 h-4 text-indigo-600" />
//                 Workspace Directives
//               </h3>
              
//               <div className="space-y-4 text-xs font-medium text-zinc-600">
//                 <div className="flex items-start gap-3">
//                   <div className="p-2 rounded-lg bg-zinc-50 border border-zinc-100 text-zinc-500 shrink-0">
//                     <CreditCard size={14} />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-zinc-800 mb-0.5">Payment Portability</h4>
//                     <p className="text-zinc-400 text-[11px] leading-relaxed">Add secondary card fallbacks directly to mitigate profile operational dropouts.</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3 border-t border-zinc-100 pt-3">
//                   <div className="p-2 rounded-lg bg-zinc-50 border border-zinc-100 text-zinc-500 shrink-0">
//                     <Receipt size={14} />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-zinc-800 mb-0.5">Automated Audits</h4>
//                     <p className="text-zinc-400 text-[11px] leading-relaxed">Tax compliance profiles generate download manifests concurrently inside the node window.</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Global Infrastructure Identification Banner */}
//             <div className="p-4 bg-zinc-100/50 border border-zinc-200/80 rounded-2xl flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
//               <span className="inline-flex items-center gap-1.5">
//                 <Settings size={12} className="text-zinc-300" />
//                 PromoConnect Secure Gateway
//               </span>
//               <span className="text-zinc-300">v2.4.0</span>
//             </div>
//           </aside>

//         </main>
//       </div>
//     </div>
//   );
// };

// export default SubscriptionDashboard;













import React, { useState, useEffect } from "react";
import {
  Loader2,
  ArrowRight,
  ShieldCheck,
  Mail,
  Layers,
  CreditCard,
  Receipt,
  Settings,
} from "lucide-react";
import { getCurrentUser } from "../../api/signin";
import { VITE_BACKEND_URL } from "../../apiConfig";

const SubscriptionDashboard = () => {
  const [companyEmail, setCompanyEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await getCurrentUser();
        // Prefer company email from current-user response
        const email =
          user?.companyEmail ||
          user?.["company email"] ||
          user?.email ||
          "Not found";
        setCompanyEmail(email);
      } catch (err) {
        setCompanyEmail("Unable to load");
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  const openSubscriptionDashboard = async () => {
    setError("");
    setOpening(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${VITE_BACKEND_URL}/api/auth/generate-dashboard-link`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Failed to open subscription dashboard");
      }

      if (!data.url) {
        throw new Error("No dashboard URL returned");
      }

      // Secure redirect – URL already contains short-lived access_token
      window.location.href = data.url;
      // or: window.open(data.url, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message || "Something went wrong");
      setOpening(false);
    }
  };

  const isValidEmail =
    companyEmail &&
    !companyEmail.includes("Not found") &&
    !companyEmail.includes("Unable");

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50/60 flex flex-col items-center justify-center py-28 text-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mb-3" />
        <p className="text-zinc-500 text-sm font-medium tracking-wide">
          Syncing Subscription Parameters...
        </p>
      </div>
    );
  }

  const isButtonDisabled = !isValidEmail || opening;

  return (
    <div className="min-h-screen bg-zinc-50/60 text-zinc-900 antialiased py-8 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-8 border-b border-zinc-200/80 pb-6">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Billing & Governance Node</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-zinc-900 tracking-tight">
            Subscription Workspace
          </h1>
          <p className="text-zinc-500 text-sm max-w-2xl font-medium mt-1">
            Review billing frameworks, access external account statements,
            control transaction limits, or scale platform capabilities.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-base font-bold text-zinc-800 tracking-tight mb-2">
                External Module Integration
              </h2>
              <p className="text-zinc-500 text-xs font-medium leading-relaxed mb-6">
                Your payment processing engine, history profiles, and credential
                structures are securely sandbox-hosted outside this primary
                application cluster. Use the tunnel launcher below to drop
                cleanly into your active session.
              </p>

              <div className="bg-zinc-50 border border-zinc-200 p-5 rounded-xl flex flex-col gap-1.5 mb-6 shadow-inner">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                  <Mail size={12} /> Active Gateway Instance Ident
                </span>
                <p
                  className={`text-sm font-mono font-bold tracking-tight truncate ${
                    isValidEmail ? "text-zinc-900" : "text-rose-600"
                  }`}
                >
                  {companyEmail}
                </p>
              </div>

              <div className="space-y-4">
                {/* Secure launch – no email in URL */}
                <button
                  type="button"
                  onClick={openSubscriptionDashboard}
                  disabled={isButtonDisabled}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 font-bold text-sm rounded-xl transition-all shadow-sm active:scale-98 w-full sm:w-auto
                    ${
                      isButtonDisabled
                        ? "bg-zinc-100 text-zinc-400 cursor-not-allowed shadow-none"
                        : "bg-zinc-900 text-white hover:bg-zinc-800"
                    }`}
                >
                  {opening ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Opening secure session...</span>
                    </>
                  ) : (
                    <>
                      <span>Launch Subscription Dashboard</span>
                      <ArrowRight className="h-4 w-4 text-zinc-400 shrink-0" />
                    </>
                  )}
                </button>

                {error && (
                  <p className="text-sm font-medium text-rose-600">{error}</p>
                )}

                <p className="text-[11px] font-medium text-zinc-400 leading-relaxed">
                  {isButtonDisabled && !opening
                    ? "Routing parameters are structurally blocked without an initialization credential trace."
                    : "A short-lived access token is issued for your tenant. No email is passed in the URL."}
                </p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 xl:col-span-4 space-y-6">
            <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                Workspace Directives
              </h3>

              <div className="space-y-4 text-xs font-medium text-zinc-600">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-zinc-50 border border-zinc-100 text-zinc-500 shrink-0">
                    <CreditCard size={14} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800 mb-0.5">
                      Payment Portability
                    </h4>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Add secondary card fallbacks directly to mitigate profile
                      operational dropouts.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-zinc-100 pt-3">
                  <div className="p-2 rounded-lg bg-zinc-50 border border-zinc-100 text-zinc-500 shrink-0">
                    <Receipt size={14} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800 mb-0.5">
                      Automated Audits
                    </h4>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Tax compliance profiles generate download manifests
                      concurrently inside the node window.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-zinc-100/50 border border-zinc-200/80 rounded-2xl flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Settings size={12} className="text-zinc-300" />
                PromoConnect Secure Gateway
              </span>
              <span className="text-zinc-300">v2.4.0</span>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
};

export default SubscriptionDashboard;