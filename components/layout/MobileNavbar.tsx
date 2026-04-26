// "use client";

// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { usePathname } from "next/navigation";
// import { useState, useEffect } from "react";
// import { Menu, X } from "lucide-react";
// import StarIcon from "@/components/ui/StarIcon";
// import { useAuth } from "@/hooks/useAuth";

// const navItems = [
//   { label: "Home", href: "/" },
//   { label: "About", href: "/about" },
//   { label: "Contestants", href: "/contestants" },
//   { label: "News", href: "/news" },
//   { label: "Contact", href: "/contact" },
// ];

// type MobileNavbarProps = {
//   variant?: "transparent" | "solid";
// };

// export default function MobileNavbar({ variant = "transparent" }: MobileNavbarProps) {
//   const [open, setOpen] = useState(false);
//   const pathname = usePathname();
//   const router = useRouter();
//   const { isAuthenticated, logout } = useAuth();

//   const isTransparent = variant === "transparent";
//   const wrapperClass = isTransparent
//     ? "absolute inset-x-0 top-0 z-40 bg-[rgba(80,93,113,0.34)]"
//     : "relative z-40 bg-white";
//   const textColor = isTransparent ? "text-white" : "text-black";

//   // Body scroll lock
//   useEffect(() => {
//     if (open) document.body.style.overflow = "hidden";
//     else document.body.style.overflow = "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [open]);

//   const handleLogOut = () => {
//     logout();
//     setOpen(false);
//     router.push("/");
//   };

//   return (
//     <>
//       {/* Top navbar */}
//       <header className={wrapperClass}>
//         <div className="flex items-center justify-between px-6 py-6">
//           <Link href="/" className="flex items-center gap-2">
//             <StarIcon size={24} />
//             <span className={`text-[24px] font-normal leading-none ${textColor}`}>
//               Next Superstar
//             </span>
//           </Link>

//           <button
//             type="button"
//             onClick={() => setOpen(true)}
//             className={`flex h-6 w-6 items-center justify-center ${textColor}`}
//             aria-label="Open menu"
//           >
//             <Menu size={24} />
//           </button>
//         </div>
//       </header>

//       {/* Drawer (only mounted when open) */}
//       {open && (
//         <div className="fixed inset-0 z-50 mx-auto max-w-[430px]">
//           {/* Backdrop */}
//           <button
//             type="button"
//             onClick={() => setOpen(false)}
//             className="absolute inset-0 bg-black/50"
//             aria-label="Close menu"
//           />

//           {/* Sidebar */}
//           <aside className="absolute inset-y-0 right-0 flex w-[80%] animate-slideIn flex-col bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.15)]">
//             {/* Top bar with close */}
//             <div className="flex items-center justify-end px-6 py-6">
//               <button
//                 type="button"
//                 onClick={() => setOpen(false)}
//                 className="flex h-[30px] w-[30px] items-center justify-center text-black"
//                 aria-label="Close menu"
//               >
//                 <X size={28} strokeWidth={1.5} />
//               </button>
//             </div>

//             {/* Nav items */}
//             <nav className="flex flex-col gap-4 pt-4">
//               {navItems.map((item) => {
//                 const isActive = pathname === item.href;
//                 return (
//                   <Link
//                     key={item.label}
//                     href={item.href}
//                     onClick={() => setOpen(false)}
//                     className={`px-6 text-[16px] font-medium leading-5 transition ${
//                       isActive ? "text-[#af8f5b]" : "text-black"
//                     }`}
//                   >
//                     {item.label}
//                   </Link>
//                 );
//               })}
//             </nav>

//             {/* Auth-aware bottom */}
//             {isAuthenticated ? (
//               // Logged in - Log Out link below nav items
//               <div className="px-6 pt-4">
//                 <button
//                   type="button"
//                   onClick={handleLogOut}
//                   className="text-left text-[16px] font-medium leading-5 text-[#666] transition hover:text-black"
//                 >
//                   Log Out
//                 </button>
//               </div>
//             ) : (
//               // Guest - Register Now button at bottom
//               <div className="mt-auto px-6 pb-10 pt-[30px]">
//                 <Link
//                   href="/register"
//                   onClick={() => setOpen(false)}
//                   className="flex h-[48px] w-full items-center justify-center rounded-[12px] bg-[#af8f5b] px-6 text-[16px] font-semibold text-white transition active:opacity-90"
//                 >
//                   Register Now
//                 </Link>
//               </div>
//             )}
//           </aside>
//         </div>
//       )}
//     </>
//   );
// }
"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import StarIcon from "@/components/ui/StarIcon";
import { useAuth } from "@/hooks/useAuth";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contestants", href: "/contestants" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

type MobileNavbarProps = {
  variant?: "transparent" | "solid";
  authAware?: boolean; // NEW: only show Log Out option when this is true
};

export default function MobileNavbar({
  variant = "transparent",
  authAware = false,
}: MobileNavbarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, logout } = useAuth();

  const isTransparent = variant === "transparent";
  const wrapperClass = isTransparent
    ? "absolute inset-x-0 top-0 z-40 bg-[rgba(80,93,113,0.34)]"
    : "relative z-40 bg-white";
  const textColor = isTransparent ? "text-white" : "text-black";

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleLogOut = () => {
    logout();
    setOpen(false);
    router.push("/");
  };

  // Show Log Out only when authAware is true AND user is logged in
  const showLogOut = authAware && isAuthenticated;

  return (
    <>
      <header className={wrapperClass}>
        <div className="flex items-center justify-between px-6 py-6">
          <Link href="/" className="flex items-center gap-2">
            <StarIcon size={24} />
            <span className={"text-[24px] font-normal leading-none " + textColor}>
              Next Superstar
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className={"flex h-6 w-6 items-center justify-center " + textColor}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 mx-auto max-w-[430px]">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu"
          />

          <aside className="absolute inset-y-0 right-0 flex w-[80%] animate-slideIn flex-col bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.15)]">
            <div className="flex items-center justify-end px-6 py-6">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-[30px] w-[30px] items-center justify-center text-black"
                aria-label="Close menu"
              >
                <X size={28} strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-col gap-4 pt-4">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={
                      "px-6 text-[16px] font-medium leading-5 transition " +
                      (isActive ? "text-[#af8f5b]" : "text-black")
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {showLogOut ? (
              // Log Out link (only when authAware && authenticated)
              <div className="px-6 pt-4">
                <button
                  type="button"
                  onClick={handleLogOut}
                  className="text-left text-[16px] font-medium leading-5 text-[#666] transition hover:text-black"
                >
                  Log Out
                </button>
              </div>
            ) : (
              // Default: Register Now button
              <div className="mt-auto px-6 pb-10 pt-[30px]">
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex h-[48px] w-full items-center justify-center rounded-[12px] bg-[#af8f5b] px-6 text-[16px] font-semibold text-white transition active:opacity-90"
                >
                  Register Now
                </Link>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}