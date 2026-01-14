import { Container } from "./ui/Container";
import { profileData } from "@/lib/data";
import { Instagram } from "lucide-react"; // Send as pseudo-telegram/whatsapp icon substitute if needed, or stick to text

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 py-12 text-white/80">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-white/10 pb-12 mb-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif text-white mb-2">{profileData.name}</h3>
            <p className="text-sm text-white/60">{profileData.crn}</p>
          </div>

          <div className="flex items-center gap-6">

            {/* WhatsApp Button */}
            <a 
              href="https://www.instagram.com/nutricionistatalitasilva?igsh=MXI3MW54bm01ZnZqYw=="
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-sage-600 hover:bg-sage-500 text-white rounded-full font-medium transition-colors flex items-center gap-2"
            >
              <Instagram className="h-5 w-5" />
              Me siga no Instagram
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
          <p>© {currentYear} {profileData.name}. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <a href="#" className="hover:text-white transition-colors">Termos</a>
             <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
