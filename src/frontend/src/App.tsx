import { Toaster } from "@/components/ui/sonner";
import { Layout } from "./components/Layout";

export default function App() {
  return (
    <>
      <Layout />
      <Toaster position="bottom-right" richColors />
    </>
  );
}
