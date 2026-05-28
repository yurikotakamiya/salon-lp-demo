import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-cream-200 bg-white py-14">
      <Container>
        <div className="flex flex-col items-center gap-5 text-center">
          <div>
            <p className="font-serif text-2xl text-ink">凛</p>
            <p className="mt-1 text-[10px] tracking-widest text-ink-faint">
              SEITAI SALON
            </p>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">
            〒150-0000 東京都渋谷区神宮前 0-0-0 〇〇ビル 3F
            <br />
            完全予約制 · 女性専用
          </p>
          <p className="text-[10px] text-ink-faint">
            © {new Date().getFullYear()} Rin Seitai Salon. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
