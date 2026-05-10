import { motion } from "framer-motion";
import { Card } from "./ui/card";
import { cn } from "../lib/utils";

export function AnimatedCard({ children, className, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <Card className={cn("h-full premium-ring", className)}>{children}</Card>
    </motion.div>
  );
}
