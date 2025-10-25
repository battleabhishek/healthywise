import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Terms() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-primary/5 via-background to-health-secondary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Terms & Conditions</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="shadow-card border-0">
          <CardHeader>
            <CardTitle>Health Tracker Terms of Service</CardTitle>
            <p className="text-sm text-muted-foreground">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </CardHeader>
          <CardContent className="prose prose-sm dark:prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing and using this health tracking application, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">2. Use License</h2>
              <p className="text-muted-foreground">
                Permission is granted to use this application for personal health tracking purposes. This license shall automatically terminate if you violate any of these restrictions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">3. Health Information Disclaimer</h2>
              <p className="text-muted-foreground">
                This application is designed for informational and tracking purposes only. It is not intended to diagnose, treat, cure, or prevent any disease or medical condition. Always consult with a qualified healthcare professional before making any health-related decisions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">4. Data Privacy</h2>
              <p className="text-muted-foreground">
                Your health data is private and secure. We use industry-standard encryption to protect your information. Your data will not be shared with third parties without your explicit consent.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">5. User Responsibilities</h2>
              <p className="text-muted-foreground">
                You are responsible for maintaining the accuracy of the data you input into the application. You agree to use the application in accordance with all applicable laws and regulations.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">6. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                The application and its creators shall not be liable for any damages arising from the use or inability to use the application, including but not limited to health-related decisions made based on the application's data.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">7. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these terms at any time. Continued use of the application after changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">8. Contact Information</h2>
              <p className="text-muted-foreground">
                For questions about these Terms & Conditions, please contact us through the application's support channels.
              </p>
            </section>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
