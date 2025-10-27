import { Button } from "@/components/ui/button";
import { Smartphone, MessageCircle, Download, CheckCircle2 } from "lucide-react";

const AppDownload = () => {
  return (
    <section id="app-download" className="py-20 bg-gradient-to-br from-primary via-[hsl(var(--primary-variant))] to-accent relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJWMzZoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white animate-fade-in-up">
            <div className="inline-block mb-4">
              <span className="text-sm font-semibold uppercase tracking-wide bg-white/20 px-3 py-1 rounded-full">
                Mobile App
              </span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Manage Your Visa Applications On-the-Go
            </h2>

            <p className="text-white/90 text-lg mb-8 leading-relaxed">
              Download our mobile app for a seamless visa application experience. Track your application status, 
              upload documents, and get real-time updates - all from your smartphone.
            </p>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {[
                "Track application status in real-time",
                "Upload and manage documents securely",
                "Get instant notifications on updates",
                "Chat with our experts directly"
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-white flex-shrink-0" />
                  <span className="text-white/90">{feature}</span>
                </div>
              ))}
            </div>


            {/* coming soon section */}
            <div className="flex items-center justify-center min-h-[30vh] px-2">
      <div className="text-center space-y-2">
        <h1 className="text-4xl md:text-6xl font-bold text-white">
          Coming Soon
        </h1>
      </div>
    </div>

            {/* App Store Buttons
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a 
                href="#" 
                className="inline-flex items-center justify-center bg-black text-white rounded-xl px-6 py-3 hover:bg-black/90 transition-all group"
              >
                <svg className="h-8 w-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5M13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-lg font-semibold">App Store</div>
                </div>
              </a>

              <a 
                href="#" 
                className="inline-flex items-center justify-center bg-black text-white rounded-xl px-6 py-3 hover:bg-black/90 transition-all group"
              >
                <svg className="h-8 w-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="text-lg font-semibold">Google Play</div>
                </div>
              </a>
            </div> */}

            {/* WhatsApp CTA */}
            <div className="flex items-center space-x-4 pt-6 border-t border-white/20">
              <MessageCircle className="h-6 w-6 text-white" />
              <div>
                <p className="text-sm text-white/80">Prefer WhatsApp?</p>
                <a 
                  href="https://wa.me/911234567890?text=Hi, I need help with visa consultation" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white font-semibold hover:underline"
                >
                  Start chatting now →
                </a>
              </div>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative mx-auto w-64 md:w-80">
              {/* Phone Frame */}
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] p-4 shadow-2xl">
                <div className="bg-white rounded-[2.5rem] overflow-hidden">
                  {/* Screen Content */}
                  <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-6 h-[500px] flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        RIA App
                      </div>
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <Smartphone className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    
                    <div className="space-y-3 flex-1">
                      <div className="bg-white rounded-xl p-4 shadow-md">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold">USA Tourist Visa</span>
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Approved</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-primary to-accent w-full" />
                        </div>
                      </div>
                      
                      <div className="bg-white rounded-xl p-4 shadow-md">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold">UK Business Visa</span>
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">Processing</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-primary to-accent w-3/4" />
                        </div>
                      </div>
                    </div>
                    
                    <Button variant="hero" className="w-full">
                      <Download className="mr-2 h-4 w-4" />
                      Start New Application
                    </Button>
                  </div>
                </div>
                
                {/* Notch */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-full" />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-xl animate-pulse">
                <CheckCircle2 className="h-6 w-6 text-accent" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-full p-3 shadow-xl animate-pulse" style={{ animationDelay: "0.5s" }}>
                <MessageCircle className="h-6 w-6 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
