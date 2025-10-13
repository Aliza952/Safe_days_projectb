import { Shield, ArrowLeft, AlertTriangle, Users, Gavel, Phone, Mail, Globe, CheckCircle2, FileWarning, BookOpen, ScrollText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/ThemeToggle";
import { useMemo } from "react";

const sections = [
  { id: "acceptance", title: "Acceptance of Terms", icon: Gavel },
  { id: "users", title: "User Responsibilities", icon: Users },
  { id: "prohibited", title: "Prohibited Activities", icon: AlertTriangle },
  { id: "emergency", title: "Emergency Services", icon: Phone },
  { id: "liability", title: "Liability & Disclaimers", icon: FileWarning },
  { id: "termination", title: "Termination", icon: ScrollText },
  { id: "contact", title: "Contact Information", icon: Mail },
];

const TermsOfService = () => {
  const navigate = useNavigate();

  const NavItem = ({ id, title, Icon }: { id: string; title: string; Icon: any }) => (
    <a
      href={`#${id}`}
      className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-primary/10"
    >
      <Icon className="h-4 w-4 text-primary group-hover:scale-110 transition" />
      <span>{title}</span>
    </a>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="bg-card/80 backdrop-blur supports-[backdrop-filter]:backdrop-blur border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <div className="hidden sm:flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold tracking-tight">NE Tourist Safety</span>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-primary/10 to-indigo-500/10" />
        <div className="container mx-auto px-4 py-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary">
              <BookOpen className="h-3.5 w-3.5" /> Legal & Compliance
            </div>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">Terms of Service</h1>
            <p className="mt-3 text-muted-foreground text-lg">Legal terms and conditions for using NE Tourist Safety System</p>
            <p className="mt-1 text-xs text-muted-foreground">Last updated: September 12, 2025</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="container mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sticky TOC */}
        <aside className="lg:col-span-3">
          <div className="sticky top-24 hidden lg:block">
            <Card className="border border-border/80">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">On this page</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5">
                {sections.map(({ id, title, icon: Icon }) => (
                  <NavItem key={id} id={id} title={title} Icon={Icon} />
                ))}
              </CardContent>
            </Card>
          </div>
        </aside>

        {/* Articles */}
        <section className="lg:col-span-9 space-y-6">
          {/* Acceptance */}
          <Card id="acceptance" className="border border-border/80 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gavel className="h-5 w-5 text-primary" /> Acceptance of Terms
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              By accessing and using the NE Tourist Safety System, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. These terms apply to all users including tourists, police personnel, transport operators, and system administrators.
            </CardContent>
          </Card>

          {/* User Responsibilities */}
          <Card id="users" className="border border-border/80 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" /> User Responsibilities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 text-muted-foreground">
              <div>
                <h4 className="font-semibold mb-2 text-foreground">Tourist Users</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Provide accurate identity information (Blockchain ID, Aadhaar/Passport)</li>
                  <li>Use emergency features only for genuine emergencies</li>
                  <li>Respect local customs and cultural sites</li>
                  <li>Follow safety guidelines and geofencing alerts</li>
                  <li>Report suspicious activities or safety concerns</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-foreground">Police & Authorities</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Respond promptly to emergency alerts within jurisdiction</li>
                  <li>Maintain confidentiality of tourist data</li>
                  <li>Use system data only for legitimate safety purposes</li>
                  <li>Update incident records accurately and timely</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-foreground">Transport Operators</h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Maintain valid permits and insurance documentation</li>
                  <li>Ensure vehicle safety standards compliance</li>
                  <li>Report route changes and passenger capacity accurately</li>
                  <li>Cooperate with safety monitoring systems</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Prohibited Activities */}
          <Card id="prohibited" className="border border-border/80 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-accent" /> Prohibited Activities
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <ul className="list-disc pl-5 space-y-2">
                <li>False emergency alerts or misuse of SOS features</li>
                <li>Sharing login credentials or unauthorized system access</li>
                <li>Attempting to bypass geofencing or security measures</li>
                <li>Using the system for illegal activities or harassment</li>
                <li>Interfering with emergency response operations</li>
                <li>Reverse engineering or compromising system security</li>
                <li>Spreading misinformation about safety conditions</li>
              </ul>
            </CardContent>
          </Card>

          {/* Emergency Services */}
          <Card id="emergency" className="border border-border/80 shadow-sm">
            <CardHeader>
              <CardTitle>Emergency Services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 text-muted-foreground">
              <div>
                <h4 className="font-semibold mb-2 text-foreground">SOS Functionality</h4>
                <p className="mb-2">The SOS feature is designed to alert authorities in genuine emergencies. By using this feature, you consent to:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Immediate location sharing with emergency responders</li>
                  <li>Recording of emergency communications</li>
                  <li>Potential involvement of multiple emergency services</li>
                  <li>Follow-up contact for incident documentation</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-foreground">Response Times</h4>
                <p>While we strive for rapid emergency response, actual response times may vary based on location, weather conditions, and resource availability. The system is a tool to assist emergency services but does not guarantee specific response times.</p>
              </div>
            </CardContent>
          </Card>

          {/* Liability */}
          <Card id="liability" className="border border-border/80 shadow-sm">
            <CardHeader>
              <CardTitle>Liability & Disclaimers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 text-muted-foreground">
              <div>
                <h4 className="font-semibold mb-2 text-foreground">Service Availability</h4>
                <p>The system operates 24/7 but may experience downtime for maintenance or due to technical issues. We are not liable for damages resulting from service interruptions, though we commit to minimizing such occurrences.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-foreground">Cultural Information</h4>
                <p>Cultural content and recommendations are provided for informational purposes. Users should verify local customs, entry requirements, and cultural sensitivities independently before visiting cultural sites.</p>
              </div>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card id="termination" className="border border-border/80 shadow-sm">
            <CardHeader>
              <CardTitle>Termination</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p className="mb-4">We reserve the right to suspend or terminate access for users who violate these terms. Terminated users may lose access to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Emergency alert capabilities</li>
                <li>Cultural exploration features</li>
                <li>Safety monitoring services</li>
                <li>Historical travel data (except legally required records)</li>
              </ul>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card id="contact" className="border border-border/80 shadow-sm">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p className="mb-4">For questions about these terms or to report violations:</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" />
                  <a href="mailto:dishantvaswani7@gmail.com" className="text-primary hover:underline">dishantvaswani7@gmail.com</a>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-primary" />
                  <span>Legal Department, Tourist Safety System</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer CTA */}
          <div className="mt-10 rounded-2xl border border-primary/20 bg-gradient-to-r from-cyan-500/10 via-primary/10 to-indigo-500/10 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="font-medium">Questions about these terms?</p>
              <p className="text-sm text-muted-foreground">Reach out and our team will get back within 48 hours.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-primary/30">Read Privacy Policy</Button>
              <Button className="bg-primary text-primary-foreground hover:opacity-90">Contact Legal</Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default TermsOfService;