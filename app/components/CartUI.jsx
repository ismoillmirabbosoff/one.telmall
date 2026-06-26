"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "./CartProvider";
import CartDrawer from "./CartDrawer";
import OrderModal from "./OrderModal";

export default function CartUI() {
  const { toast } = useCart();
  return (
    <>
      <CartDrawer />
      <OrderModal />
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2 rounded-full bg-brand-600 px-5 py-3 font-semibold text-white shadow-2xl shadow-brand-500/40"
          >
            <CheckCircle2 size={18} /> {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
